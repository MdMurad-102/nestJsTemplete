import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    await prisma.user.upsert({
        where: {
            email: 'admin@nest-template.dev',
        },
        update: {},
        create: {
            email: 'admin@nest-template.dev',
            name: 'Admin',
        },
    });
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
