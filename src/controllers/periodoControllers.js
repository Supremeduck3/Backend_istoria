import model from '../models/periodoModel.js';
import createCrudController from './crudController.js';

const controller = createCrudController(model, {
    categoria: {
        type: 'string',
        required: true,
        values: ['PRE_HISTORIA', 'ANTIGUIDADE', 'IDADE_MEDIA', 'IDADE_MODERNA', 'IDADE_CONTEMPORANEA'],
    },
    anoInicio: { type: 'integer', required: true },
    anoFim: { type: 'integer', nullable: true },
    figuraMarcante: { type: 'string', required: true },
}, 'período');

export const { criar, buscarTodos, buscarPorId, atualizar, deletar } = controller;
