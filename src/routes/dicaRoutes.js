import express from 'express';
import * as dica from './../controllers/dicaControllers.js';

const router = express.Router();

router.post('/criar',dica.criar);
router.get('/', dica.buscarTodos);
router.get('/:tipo/:id', dica.buscarPorId);
router.delete('/:tipo/:id',dica.deletar);
router.put('/:tipo/:id', dica.atualizar);

export default router
