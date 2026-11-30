import model from '../models/carreiraModel.js';
import createCrudController from './crudController.js';

const controller = createCrudController(model, {
    numero: { type: 'integer', required: true },
    titulo: { type: 'string', required: true },
    descricao: { type: 'string', required: true },
    ondeAtua: { type: 'string', required: true },
}, 'carreira');

export const { criar, buscarTodos, buscarPorId, atualizar, deletar } = controller;
