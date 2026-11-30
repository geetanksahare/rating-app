const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash('Admin@123', 10);

  // 1. Admin
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'System Administrator Account',
      email: 'admin@example.com',
      password: hash,
      address: 'Head Office, Pune',
      role: 'ADMIN',
    },
  });

  // 2. Store owner
  const owner = await prisma.user.upsert({
    where: { email: 'owner@example.com' },
    update: {},
    create: {
      name: 'Store Owner Number One Demo',
      email: 'owner@example.com',
      password: hash,
      address: 'Market Road, Pune',
      role: 'OWNER',
    },
  });

  // 3. Normal user
  await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      name: 'Normal User Number One Demo',
      email: 'user@example.com',
      password: hash,
      address: 'Koregaon Park, Pune',
      role: 'USER',
    },
  });

  // 4. Store (linked to the owner)
  await prisma.store.upsert({
    where: { email: 'store1@example.com' },
    update: {},
    create: {
      name: 'Demo Store One',
      email: 'store1@example.com',
      address: 'MG Road, Pune',
      ownerId: owner.id,
    },
  });

  console.log('Seeded successfully.');
  console.log('Admin : admin@example.com / Admin@123');
  console.log('Owner : owner@example.com / Admin@123');
  console.log('User  : user@example.com  / Admin@123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());