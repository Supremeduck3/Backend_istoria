import model from '../models/integranteModel.js';
import createCrudController from './crudController.js';

const controller = createCrudController(model, {
    urlFoto: { type: 'string', nullable: true },
    nome: { type: 'string', required: true },
    cargo: { type: 'string', required: true },
    descricaoCargo: { type: 'string', required: true },
}, 'integrante');

export const { criar, buscarTodos, buscarPorId, atualizar, deletar } = controller;
