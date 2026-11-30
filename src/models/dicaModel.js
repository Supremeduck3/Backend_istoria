import prisma from '../lib/prismaClient.js';

const delegates = {
    'como-estudar': prisma.comoEstudar,
    aprendizagem: prisma.aprendizagem,
    vestibulares: prisma.vestibulares,
};

function delegateFor(tipo) {
    return delegates[tipo];
}

export default class DicaModel {
    static async buscarTodos() {
        const grupos = await Promise.all(
            Object.entries(delegates).map(async ([tipo, delegate]) =>
                (await delegate.findMany()).map((dica) => ({ ...dica, tipo }))
            )
        );
        return grupos.flat();
    }

    static async buscarPorId(tipo, id) {
        const delegate = delegateFor(tipo);
        if (!delegate) return null;
        const data = await delegate.findUnique({ where: { id } });
        return data ? { ...data, tipo } : null;
    }

    static async criar(tipo, data) {
        const created = await delegateFor(tipo).create({ data });
        return { ...created, tipo };
    }

    static async atualizar(tipo, id, data) {
        const updated = await delegateFor(tipo).update({ where: { id }, data });
        return { ...updated, tipo };
    }

    static deletar(tipo, id) {
        return delegateFor(tipo).delete({ where: { id } });
    }
}
