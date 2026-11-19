require('dotenv/config');
const { PrismaClient } = require('@prisma/client');
const { registerUser, authenticateUser } = require('./auth');
const prisma = new PrismaClient();

async function runSecurityAudit() {
  // Limpa o usuário de testes de execuções anteriores, para o script poder rodar mais de uma vez
  await prisma.user.deleteMany({ where: { email: 'carlos@sec.org' } });

  const registered = await registerUser('Carlos Silveira', 'carlos@sec.org', 'SuperSecretPass123!');
  console.log('Usuário registrado com sucesso (payload seguro):', registered);

  // Consulta direta no banco, para ver o que realmente foi gravado
  const rawRecords = await prisma.$queryRaw`SELECT email, password FROM User WHERE email = 'carlos@sec.org'`;
  const hash = rawRecords[0].password;
  console.log('Registro bruto no banco de dados:', rawRecords[0]);
  console.log('Prefixo bcrypt detectado ($2b$):', hash.startsWith('$2b$'));
  console.log('Tamanho total da string hash:', hash.length);

  // Teste de sucesso
  const authSuccess = await authenticateUser('carlos@sec.org', 'SuperSecretPass123!');
  console.log('Autenticação bem-sucedida:', authSuccess.email);

  // Teste de falha: senha errada
  try {
    await authenticateUser('carlos@sec.org', 'senhaErrada123');
  } catch (err) {
    console.log('Falha esperada (senha errada):', err.message);
  }

  // Teste de falha: usuário inexistente
  try {
    await authenticateUser('naoexiste@sec.org', 'SuperSecretPass123!');
  } catch (err) {
    console.log('Falha esperada (usuário inexistente):', err.message);
  }
}

runSecurityAudit()
  .catch(err => console.error(err))
  .finally(async () => await prisma.$disconnect());
