import model from '../models/cursosModel.js';
import createCrudController from './crudController.js';

const controller = createCrudController(model, {
    numero: { type: 'integer', required: true },
    nome: { type: 'string', required: true },
    descricao: { type: 'string', required: true },
}, 'curso');

export const { criar, buscarTodos, buscarPorId, atualizar, deletar } = controller;
