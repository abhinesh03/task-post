// backend/prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const products = [
    { name: 'Wireless Headphones', price: 99.99, image: 'https://via.placeholder.com/150' },
    { name: 'Mechanical Keyboard', price: 149.50, image: 'https://via.placeholder.com/150' },
    { name: 'Gaming Mouse', price: 59.99, image: 'https://via.placeholder.com/150' },
    { name: '4K Monitor', price: 299.00, image: 'https://via.placeholder.com/150' },
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }
  console.log('Seeding complete!');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());