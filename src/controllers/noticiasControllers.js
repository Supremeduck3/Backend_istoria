import model from '../models/noticiasModel.js';
import createCrudController from './crudController.js';

const controller = createCrudController(model, {
    imagem: { type: 'string', nullable: true },
    categoria: { type: 'string', required: true },
    titulo: { type: 'string', required: true },
    linhaFina: { type: 'string', required: true },
    autor: { type: 'string', required: true },
    data: { type: 'date' },
    corpoTexto: { type: 'string', required: true },
}, 'notícia');

export const { criar, buscarTodos, buscarPorId, atualizar, deletar } = controller;
