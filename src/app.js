// app.js: monta a aplicação Express (middlewares e rotas).
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import modalidadesRoutes from './routes/modalidadesRoutes.js';
import turmasRoutes from './routes/turmasRoutes.js';
import { ErroApi } from './erros.js';

const app = express();

// Libera o front-end (outro endereço) para chamar a API
app.use(cors());
// Permite receber JSON no corpo das requisições (req.body)
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', horario: new Date().toISOString() });
});

app.get('/', (req, res) => {
  res.json({
    nome: 'API Gestão de Academia',
    versao: '1.0.0',
    rotas: [
      'POST /api/auth/cadastro',
      'POST /api/auth/login',
      'GET /api/auth/me',
      'GET /api/modalidades',
      'GET /api/modalidades/:id',
      'POST /api/modalidades',
      'PUT /api/modalidades/:id',
      'DELETE /api/modalidades/:id',
      'GET /api/turmas',
      'GET /api/turmas/:id',
      'POST /api/turmas',
      'PUT /api/turmas/:id',
      'PATCH /api/turmas/:id/status',
      'DELETE /api/turmas/:id',
    ],
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/modalidades', modalidadesRoutes);
app.use('/api/turmas', turmasRoutes);

// Rota que não existe: 404 no mesmo formato dos outros erros
app.use((req, res) => {
  res.status(404).json({ erro: `Rota ${req.method} ${req.path} não existe` });
});

// Tratamento de erros: sempre o último app.use. Todo erro sai no mesmo formato.
app.use((erro, req, res, next) => {
  // erros que nós mesmos lançamos com throw new ErroApi(...)
  if (erro instanceof ErroApi) {
    return res.status(erro.status).json({ erro: erro.message, detalhes: erro.detalhes });
  }
  // JSON mal escrito no corpo da requisição
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido no corpo da requisição' });
  }
  // Prisma: valor repetido num campo único (@unique)
  if (erro.code === 'P2002') {
    return res.status(409).json({ erro: 'Já existe um registro com esse valor' });
  }
  console.error(erro);
  res.status(500).json({ erro: 'Erro interno no servidor' });
});

export default app;
