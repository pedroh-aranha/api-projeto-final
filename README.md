# API · Gestão de Academia

Sistema para academia ou estúdio: modalidades, turmas com horário e vagas, inscrição de alunos e registro de presença.

Projeto final do Curso Desenvolvimento Web · SENAI.

**API publicada:** https://gestorfit.onrender.com

## Tecnologias

Node.js 24 · Express 5 · PostgreSQL (Neon) · Prisma 7 · bcryptjs · JSON Web Token · Render

## Banco de dados

| Tabela | Campos |
|---|---|
| usuarios | id, nome, email (único), senhaHash, criadoEm |
| modalidades | id, nome (único) |
| turmas | id, diaSemana, horario, instrutor, vagas, status, modalidadeId, criadoEm |

Cada item de `modalidades` tem vários `turmas` (relacionamento 1:N pela chave estrangeira `modalidadeId`).

## Rotas

| Método | Rota | Login | Status |
|---|---|---|---|
| POST | /api/auth/cadastro | não | 201, 400, 409 |
| POST | /api/auth/login | não | 200, 400, 401 |
| GET | /api/auth/me | sim | 200, 401 |
| GET | /api/modalidades | não | 200 |
| POST | /api/modalidades | sim | 201, 400, 401, 409 |
| GET | /api/turmas | não | 200 |
| GET | /api/turmas/:id | não | 200, 400, 404 |
| POST | /api/turmas | sim | 201, 400, 401 |
| PUT | /api/turmas/:id | sim | 200, 400, 401, 404 |
| DELETE | /api/turmas/:id | sim | 204, 400, 401, 404 |

Rotas com login exigem o cabeçalho `Authorization: Bearer <token>`, com o token devolvido pelo login.

Exemplo de cadastro (`POST /api/turmas`):

```json
{
  "diaSemana": "quinta",
  "horario": "18:00",
  "vagas": 10,
  "instrutor": "Lia",
  "modalidadeId": 1
}
```

## Formato dos erros

Todo erro responde `{ "erro": "mensagem" }`. Erros de dados (400) trazem também `"detalhes": [ ... ]`.
400 dados inválidos · 401 sem login ou token inválido · 404 não encontrado · 409 valor repetido.

## Como rodar no computador ou no codespace

```bash
npm install
cp .env.example .env        # preencha DATABASE_URL e JWT_SECRET
npx prisma generate
npx prisma migrate dev
npm run seed
npm run dev
```

## Testes

Coleção do Postman em `postman/`: importe, troque `baseUrl` e rode a coleção inteira (o login guarda o token sozinho).