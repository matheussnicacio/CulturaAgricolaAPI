import express from 'express';
import { router as culturaRoutes } from './routes/cultura_routes.js';

const app = express();
const PORT = process.env.PORT || 8080; 

app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Rota principal
app.get('/', (req, res) => {
  res.json({
    message: 'API de Cultura Agrícola',
    version: '1.0.0',
    endpoints: {
      'POST /cultura': 'Criar nova cultura',
      'GET /cultura': 'Listar todas as culturas',
      'GET /cultura/:codigo_cultura': 'Buscar cultura por código',
      'PUT /cultura/:codigo_cultura': 'Atualizar cultura',
      'DELETE /cultura/:codigo_cultura': 'Deletar cultura'
    }
  });
});

// Rotas da API
app.use('/api', culturaRoutes);

app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Rota não encontrada'
  });
});

app.use((err, req, res, next) => {
  console.error('Erro não tratado:', err);
  res.status(500).json({
    status: 'error',
    message: 'Erro interno do servidor'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📍 Acesse: http://localhost:${PORT}`);
});

export default app;