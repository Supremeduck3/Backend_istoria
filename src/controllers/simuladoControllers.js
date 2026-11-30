import model from '../models/simuladoModel.js';

function parseId(value) {
    if (!/^[1-9]\d*$/.test(value)) return null;
    const id = Number(value);
    return Number.isSafeInteger(id) ? id : null;
}

function validate(body, partial = false) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { error: 'Corpo da requisição inválido.' };
    }
    const allowed = ['enunciado', 'explicacao', 'alternativas'];
    const unknown = Object.keys(body).filter((key) => !allowed.includes(key));
    if (unknown.length) return { error: `Campo(s) não permitido(s): ${unknown.join(', ')}.` };
    if (partial && Object.keys(body).length === 0) return { error: 'Envie ao menos um campo para atualizar.' };
    if (!partial && (typeof body.enunciado !== 'string' || body.enunciado.trim() === '')) {
        return { error: 'O campo enunciado é obrigatório e deve ser um texto válido.' };
    }
    if (partial && Object.hasOwn(body, 'enunciado') && (typeof body.enunciado !== 'string' || body.enunciado.trim() === '')) {
        return { error: 'O campo enunciado deve ser um texto válido.' };
    }
    if (Object.hasOwn(body, 'explicacao') && body.explicacao !== null && typeof body.explicacao !== 'string') {
        return { error: 'O campo explicacao deve ser um texto ou null.' };
    }

    const data = {};
    if (Object.hasOwn(body, 'enunciado')) data.enunciado = body.enunciado;
    if (Object.hasOwn(body, 'explicacao')) data.explicacao = body.explicacao;
    if (Object.hasOwn(body, 'alternativas')) {
        if (!Array.isArray(body.alternativas)) return { error: 'O campo alternativas deve ser uma lista.' };
        const ids = new Set();
        const alternativas = [];
        for (const alternativa of body.alternativas) {
            if (!alternativa || typeof alternativa !== 'object' || Array.isArray(alternativa)) {
                return { error: 'Cada alternativa deve conter texto e correta.' };
            }
            const keys = Object.keys(alternativa);
            if (keys.some((key) => !['id', 'texto', 'correta'].includes(key))) {
                return { error: 'Cada alternativa aceita apenas id, texto e correta.' };
            }
            if (typeof alternativa.texto !== 'string' || alternativa.texto.trim() === '' || typeof alternativa.correta !== 'boolean') {
                return { error: 'Cada alternativa deve conter texto válido e correta como booleano.' };
            }
            if (Object.hasOwn(alternativa, 'id')) {
                if (!Number.isSafeInteger(alternativa.id) || alternativa.id < 1 || ids.has(alternativa.id)) {
                    return { error: 'Os ids das alternativas devem ser inteiros positivos e únicos.' };
                }
                ids.add(alternativa.id);
            }
            alternativas.push({
                ...(alternativa.id !== undefined ? { id: alternativa.id } : {}),
                texto: alternativa.texto,
                correta: alternativa.correta,
            });
        }
        data.alternativas = alternativas;
    }
    return { data };
}

export const criar = async (req, res) => {
    const result = validate(req.body);
    if (result.error) return res.status(400).json({ error: result.error });
    try {
        const data = await model.criar(result.data);
        return res.status(201).json({ message: 'Registro foi criado corretamente', data });
    } catch (error) {
        console.error('Erro ao criar questão:', error);
        return res.status(500).json({ error: 'Erro interno ao salvar registro.' });
    }
};

export const buscarTodos = async (req, res) => {
    try {
        return res.status(200).json({ data: await model.buscarTodos() });
    } catch (error) {
        console.error('Erro ao buscar questões:', error);
        return res.status(500).json({ error: 'Erro ao buscar registros.' });
    }
};

export const buscarPorId = async (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) return res.status(400).json({ error: 'ID inválido.' });
    try {
        const data = await model.buscarPorId(id);
        if (!data) return res.status(404).json({ error: 'Registro não encontrado.' });
        return res.status(200).json({ data });
    } catch (error) {
        console.error('Erro ao buscar questão:', error);
        return res.status(500).json({ error: 'Erro ao buscar registro.' });
    }
};

export const atualizar = async (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) return res.status(400).json({ error: 'ID inválido.' });
    const result = validate(req.body, true);
    if (result.error) return res.status(400).json({ error: result.error });
    try {
        const existing = await model.buscarPorId(id);
        if (!existing) return res.status(404).json({ error: 'Registro não encontrado para atualizar.' });
        if (result.data.alternativas) {
            const existingIds = new Set(existing.alternativas.map(({ id: alternativeId }) => alternativeId));
            if (result.data.alternativas.some(({ id: alternativeId }) => alternativeId !== undefined && !existingIds.has(alternativeId))) {
                return res.status(400).json({ error: 'Uma ou mais alternativas não pertencem a esta questão.' });
            }
        }
        const data = await model.atualizar(id, result.data);
        return res.status(200).json({ message: 'Questão atualizada com sucesso!', data });
    } catch (error) {
        console.error('Erro ao atualizar questão:', error);
        return res.status(500).json({ error: 'Erro ao atualizar registro.' });
    }
};

export const deletar = async (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) return res.status(400).json({ error: 'ID inválido.' });
    try {
        const existing = await model.buscarPorId(id);
        if (!existing) return res.status(404).json({ error: 'Registro não encontrado para deletar.' });
        await model.deletar(id);
        return res.status(200).json({ message: 'Questão deletada com sucesso!', deletado: existing });
    } catch (error) {
        console.error('Erro ao deletar questão:', error);
        return res.status(500).json({ error: 'Erro ao deletar registro.' });
    }
};
