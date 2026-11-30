import model from '../models/dicaModel.js';

const TIPOS_VALIDOS = ['como-estudar', 'aprendizagem', 'vestibulares'];

function parseId(value) {
    if (!/^[1-9]\d*$/.test(value)) return null;
    const id = Number(value);
    return Number.isSafeInteger(id) ? id : null;
}

function validFields(body, partial = false) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { error: 'Corpo da requisição inválido.' };
    }
    const allowed = partial ? ['numero', 'nome', 'descricao'] : ['tipo', 'numero', 'nome', 'descricao'];
    const unknown = Object.keys(body).filter((key) => !allowed.includes(key));
    if (unknown.length) return { error: `Campo(s) não permitido(s): ${unknown.join(', ')}.` };
    if (partial && Object.keys(body).length === 0) return { error: 'Envie ao menos um campo para atualizar.' };
    if (!partial && !TIPOS_VALIDOS.includes(body.tipo)) {
        return { error: `O campo tipo deve ser um destes valores: ${TIPOS_VALIDOS.join(', ')}.` };
    }

    const data = {};
    for (const field of ['numero', 'nome', 'descricao']) {
        if (!Object.hasOwn(body, field)) {
            if (!partial) return { error: `O campo ${field} é obrigatório.` };
            continue;
        }
        if (field === 'numero') {
            if (!Number.isInteger(body.numero)) return { error: 'O campo numero deve ser um número inteiro.' };
        } else if (typeof body[field] !== 'string' || body[field].trim() === '') {
            return { error: `O campo ${field} deve ser um texto válido.` };
        }
        data[field] = body[field];
    }
    return { data };
}

export const buscarTodos = async (req, res) => {
    try {
        return res.status(200).json({ data: await model.buscarTodos() });
    } catch (error) {
        console.error('Erro ao buscar dicas:', error);
        return res.status(500).json({ error: 'Erro ao buscar registros.' });
    }
};

export const criar = async (req, res) => {
    const result = validFields(req.body);
    if (result.error) return res.status(400).json({ error: result.error });
    try {
        const data = await model.criar(req.body.tipo, result.data);
        return res.status(201).json({ message: 'Registro foi criado corretamente', data });
    } catch (error) {
        console.error('Erro ao criar dica:', error);
        return res.status(500).json({ error: 'Erro interno ao salvar registro.' });
    }
};

export const buscarPorId = async (req, res) => {
    const { tipo } = req.params;
    const id = parseId(req.params.id);
    if (!TIPOS_VALIDOS.includes(tipo)) return res.status(400).json({ error: 'Tipo de dica inválido.' });
    if (id === null) return res.status(400).json({ error: 'ID inválido.' });
    try {
        const data = await model.buscarPorId(tipo, id);
        if (!data) return res.status(404).json({ error: 'Registro não encontrado.' });
        return res.status(200).json({ data });
    } catch (error) {
        console.error('Erro ao buscar dica:', error);
        return res.status(500).json({ error: 'Erro ao buscar registro.' });
    }
};

export const atualizar = async (req, res) => {
    const { tipo } = req.params;
    const id = parseId(req.params.id);
    if (!TIPOS_VALIDOS.includes(tipo)) return res.status(400).json({ error: 'Tipo de dica inválido.' });
    if (id === null) return res.status(400).json({ error: 'ID inválido.' });
    const result = validFields(req.body, true);
    if (result.error) return res.status(400).json({ error: result.error });
    try {
        if (!(await model.buscarPorId(tipo, id))) {
            return res.status(404).json({ error: 'Registro não encontrado para atualizar.' });
        }
        const data = await model.atualizar(tipo, id, result.data);
        return res.status(200).json({ message: `O registro "${data.nome}" foi atualizado com sucesso!`, data });
    } catch (error) {
        console.error('Erro ao atualizar dica:', error);
        return res.status(500).json({ error: 'Erro ao atualizar registro.' });
    }
};

export const deletar = async (req, res) => {
    const { tipo } = req.params;
    const id = parseId(req.params.id);
    if (!TIPOS_VALIDOS.includes(tipo)) return res.status(400).json({ error: 'Tipo de dica inválido.' });
    if (id === null) return res.status(400).json({ error: 'ID inválido.' });
    try {
        const data = await model.buscarPorId(tipo, id);
        if (!data) return res.status(404).json({ error: 'Registro não encontrado para deletar.' });
        await model.deletar(tipo, id);
        return res.status(200).json({ message: `O registro "${data.nome}" foi deletado com sucesso!`, deletado: data });
    } catch (error) {
        console.error('Erro ao deletar dica:', error);
        return res.status(500).json({ error: 'Erro ao deletar registro.' });
    }
};
