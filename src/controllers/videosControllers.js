import model from '../models/videoModel.js';
import createCrudController from './crudController.js';

const controller = createCrudController(model, {
    url: { type: 'string', required: true },
    categoria: { type: 'string', required: true },
    titulo: { type: 'string', required: true },
    descricao: { type: 'string', nullable: true },
    fonte: { type: 'string', required: true },
}, 'vídeo');

export const { criar, buscarTodos, buscarPorId, atualizar, deletar } = controller;
