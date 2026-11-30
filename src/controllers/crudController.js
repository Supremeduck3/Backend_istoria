const isValidDate = (value) => !Number.isNaN(new Date(value).getTime());

function validate(body, fields, partial = false) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { error: 'Corpo da requisição inválido.' };
    }

    const unknownFields = Object.keys(body).filter((key) => !Object.hasOwn(fields, key));
    if (unknownFields.length) {
        return { error: `Campo(s) não permitido(s): ${unknownFields.join(', ')}.` };
    }
    if (partial && Object.keys(body).length === 0) {
        return { error: 'Envie ao menos um campo para atualizar.' };
    }

    const data = {};
    for (const [name, definition] of Object.entries(fields)) {
        const present = Object.hasOwn(body, name);
        if (!present) {
            if (!partial && definition.required) {
                return { error: `O campo ${name} é obrigatório.` };
            }
            continue;
        }

        const value = body[name];
        if (value === null && definition.nullable) {
            data[name] = null;
            continue;
        }
        if (definition.type === 'string') {
            if (typeof value !== 'string' || (definition.required && value.trim() === '')) {
                return { error: `O campo ${name} deve ser um texto válido.` };
            }
            if (definition.values && !definition.values.includes(value)) {
                return { error: `O campo ${name} deve ser um destes valores: ${definition.values.join(', ')}.` };
            }
            data[name] = value;
        } else if (definition.type === 'integer') {
            if (!Number.isInteger(value)) {
                return { error: `O campo ${name} deve ser um número inteiro.` };
            }
            data[name] = value;
        } else if (definition.type === 'date') {
            if (typeof value !== 'string' || !isValidDate(value)) {
                return { error: `O campo ${name} deve ser uma data válida.` };
            }
            data[name] = new Date(value);
        }
    }
    return { data };
}

function parseId(value) {
    if (!/^[1-9]\d*$/.test(value)) {
        return null;
    }
    const id = Number(value);
    return Number.isSafeInteger(id) ? id : null;
}

export default function createCrudController(model, fields, label) {
    return {
        async criar(req, res) {
            const result = validate(req.body, fields);
            if (result.error) {
                return res.status(400).json({ error: result.error });
            }
            try {
                const data = await model.criar(result.data);
                return res.status(201).json({ message: 'Registro foi criado corretamente', data });
            } catch (error) {
                console.error(`Erro ao criar ${label}:`, error);
                return res.status(500).json({ error: 'Erro interno ao salvar registro.' });
            }
        },

        async buscarTodos(req, res) {
            try {
                const data = await model.buscarTodos();
                return res.status(200).json({ data });
            } catch (error) {
                console.error(`Erro ao buscar ${label}:`, error);
                return res.status(500).json({ error: 'Erro ao buscar registros.' });
            }
        },

        async buscarPorId(req, res) {
            const id = parseId(req.params.id);
            if (id === null) {
                return res.status(400).json({ error: 'ID inválido.' });
            }
            try {
                const data = await model.buscarPorId(id);
                if (!data) {
                    return res.status(404).json({ error: 'Registro não encontrado.' });
                }
                return res.status(200).json({ data });
            } catch (error) {
                console.error(`Erro ao buscar ${label}:`, error);
                return res.status(500).json({ error: 'Erro ao buscar registro.' });
            }
        },

        async atualizar(req, res) {
            const id = parseId(req.params.id);
            if (id === null) {
                return res.status(400).json({ error: 'ID inválido.' });
            }
            const result = validate(req.body, fields, true);
            if (result.error) {
                return res.status(400).json({ error: result.error });
            }
            try {
                const existing = await model.buscarPorId(id);
                if (!existing) {
                    return res.status(404).json({ error: 'Registro não encontrado para atualizar.' });
                }
                const data = await model.atualizar(id, result.data);
                return res.status(200).json({ message: `O registro "${data.titulo || data.nome || data.categoria || data.id}" foi atualizado com sucesso!`, data });
            } catch (error) {
                console.error(`Erro ao atualizar ${label}:`, error);
                return res.status(500).json({ error: 'Erro ao atualizar registro.' });
            }
        },

        async deletar(req, res) {
            const id = parseId(req.params.id);
            if (id === null) {
                return res.status(400).json({ error: 'ID inválido.' });
            }
            try {
                const data = await model.buscarPorId(id);
                if (!data) {
                    return res.status(404).json({ error: 'Registro não encontrado para deletar.' });
                }
                await model.deletar(id);
                return res.status(200).json({ message: `O registro "${data.titulo || data.nome || data.categoria || data.id}" foi deletado com sucesso!`, deletado: data });
            } catch (error) {
                console.error(`Erro ao deletar ${label}:`, error);
                return res.status(500).json({ error: 'Erro ao deletar registro.' });
            }
        },
    };
}
