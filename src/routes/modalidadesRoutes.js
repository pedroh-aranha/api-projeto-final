// Routes de modalidades: listar é livre; cadastrar, alterar e excluir exigem login.
import { Router } from 'express';
import { listar, buscarPorId, criar, atualizar, excluir } from '../controllers/modalidadesController.js';
import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

router.get('/', listar);
router.get('/:id', buscarPorId);
router.post('/', autenticar, criar);
router.put('/:id', autenticar, atualizar);
router.delete('/:id', autenticar, excluir);

export default router;
