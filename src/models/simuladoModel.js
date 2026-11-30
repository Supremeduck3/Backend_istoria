import prisma from '../lib/prismaClient.js';

const includeAlternativas = { alternativas: true };

export default class QuestaoModel {
    static buscarTodos() {
        return prisma.questao.findMany({ include: includeAlternativas });
    }

    static buscarPorId(id) {
        return prisma.questao.findUnique({ where: { id }, include: includeAlternativas });
    }

    static criar({ alternativas = [], ...data }) {
        return prisma.questao.create({
            data: {
                ...data,
                alternativas: {
                    create: alternativas.map(({ texto, correta }) => ({ texto, correta })),
                },
            },
            include: includeAlternativas,
        });
    }

    static async atualizar(id, { alternativas, ...data }) {
        if (alternativas === undefined) {
            return prisma.questao.update({
                where: { id },
                data,
                include: includeAlternativas,
            });
        }

        return prisma.$transaction(async (transaction) => {
            if (Object.keys(data).length) {
                await transaction.questao.update({ where: { id }, data });
            }
            const retainedIds = alternativas.filter((item) => item.id !== undefined).map((item) => item.id);
            await transaction.alternativa.deleteMany({
                where: { questaoId: id, ...(retainedIds.length ? { id: { notIn: retainedIds } } : {}) },
            });
            for (const { id: alternativeId, texto, correta } of alternativas) {
                if (alternativeId === undefined) {
                    await transaction.alternativa.create({ data: { questaoId: id, texto, correta } });
                } else {
                    await transaction.alternativa.update({
                        where: { id: alternativeId },
                        data: { texto, correta },
                    });
                }
            }
            return transaction.questao.findUnique({ where: { id }, include: includeAlternativas });
        });
    }

    static deletar(id) {
        return prisma.questao.delete({ where: { id }, include: includeAlternativas });
    }
}
