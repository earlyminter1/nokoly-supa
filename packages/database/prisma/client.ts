import { PrismaClient } from "@prisma/client";

const prismaClientSingleton = () => {
	return new PrismaClient({
		log: ["error", "warn", "query"],
		datasources: {
			db: {
				url: process.env.DATABASE_URL,
			},
		},
	});
};

declare global {
	var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

// @ts-ignore -- This is the recommended way to handle Prisma singleton in Next.js
const prismaInstance = globalThis.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== "production") {
	// @ts-ignore -- This is the recommended way to handle Prisma singleton in Next.js
	globalThis.prisma = prismaInstance;
}

export { prismaInstance as db };
