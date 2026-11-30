import model from '../models/estagioModel.js';
import createCrudController from './crudController.js';

const controller = createCrudController(model, {
    numero: { type: 'integer', required: true },
    titulo: { type: 'string', required: true },
    descricao: { type: 'string', required: true },
}, 'estágio');

export const { criar, buscarTodos, buscarPorId, atualizar, deletar } = controller;
