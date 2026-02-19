import { Router } from 'express';
import * as usuariosController from '../data/usuarios'

const router = Router();

router.get('/', usuariosController.getAll);
router.get('/:id', usuariosController.getById);
router.post('/', usuariosController.create);
router.put('/:id', usuariosController.update);
router.patch('/:id', usuariosController.partialUpdate);
router.delete('/:id', usuariosController.remove);

export default router;