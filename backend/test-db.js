const { PrismaClient } = require('@prisma/client');
async function test() {
  const passwords = ['postgres', 'password', 'admin', 'root', '1234', '123456', 'Admin@1234', ''];
  for (let p of passwords) {
    process.env.DATABASE_URL = `postgresql://postgres:${p}@localhost:5432/humanitarian_db?schema=public`;
    const prisma = new PrismaClient({ log: [] });
    try {
      await prisma.$connect();
      console.log('SUCCESS:', p);
      await prisma.$disconnect();
      return;
    } catch(e) { }
  }
  console.log('FAILED ALL');
}
test();
