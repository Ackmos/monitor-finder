// src/lib/prisma.ts
import { PrismaClient } from '../generated/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });


// Wir definieren einen globalen Typ für den Prisma-Client, 
// um TypeScript-Fehler zu vermeiden.
const globalForPrisma = global as unknown as { prisma: PrismaClient }

// Singleton-Pattern: In Next.js (Entwicklungsmodus) verhindert dies, 
// dass bei jedem "Hot Reload" eine neue Datenbankverbindung geöffnet wird.
export const prisma = new PrismaClient({adapter});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma