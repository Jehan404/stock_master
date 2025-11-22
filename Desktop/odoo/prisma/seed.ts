import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const locations = [
        { name: "Main Warehouse", type: "Warehouse" },
        { name: "Production Rack", type: "Shelf" },
        { name: "Shelf A", type: "Shelf" },
        { name: "Shelf B", type: "Shelf" },
        { name: "Return Bin", type: "Bin" },
    ];

    console.log("Seeding locations...");

    for (const loc of locations) {
        const existing = await prisma.location.findFirst({
            where: { name: loc.name },
        });

        if (!existing) {
            await prisma.location.create({
                data: loc,
            });
            console.log(`Created location: ${loc.name}`);
        } else {
            console.log(`Location already exists: ${loc.name}`);
        }
    }

    console.log("Seeding completed.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
