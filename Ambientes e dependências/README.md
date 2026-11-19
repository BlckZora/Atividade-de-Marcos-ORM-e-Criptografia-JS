# Atividade ORM e Criptografia em Node.js

Atividade em grupo (Professor Marcos Cesar): ORM com Prisma (Aula 12) e senhas com bcrypt (Aula 13).

## Tecnologias
Node.js, Prisma ORM 6, SQLite e bcrypt.

## Arquivos
- `prisma/schema.prisma`: modelos User e Task
- `prisma/migrations/`: histórico das migrações
- `crud.js`: criar, ler, atualizar e excluir (Aula 12)
- `auth.js`: cadastro e login com senha em hash (Aula 13)
- `audit.js`: auditoria do hash no banco e testes de login (Aula 13)

## Como rodar
1. Instale as dependências: `npm install`
2. Crie um arquivo `.env` com a linha: `DATABASE_URL="file:./dev.db"`
3. Aplique as migrações: `npx prisma migrate dev`
4. Rode o CRUD: `node crud.js`
5. Rode a auditoria de segurança: `node audit.js`
