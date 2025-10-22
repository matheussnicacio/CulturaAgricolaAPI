import express from 'express';
import culturaController from '../controller/cultura_controller.js';

const router = express.Router();

// CREATE - Criar nova cultura
router.post('/cultura', culturaController.create);

// READ ALL - Listar todas as culturas
router.get('/cultura', culturaController.findAll);

// READ ONE - Buscar cultura por código
router.get('/cultura/:codigo_cultura', culturaController.findByCodigo);

// UPDATE - Atualizar cultura
router.put('/cultura/:codigo_cultura', culturaController.update);

// DELETE - Deletar cultura
router.delete('/cultura/:codigo_cultura', culturaController.delete);

export { router };