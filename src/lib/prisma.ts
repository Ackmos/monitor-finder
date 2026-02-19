// src/lib/prisma.ts
import { PrismaClient } from '../generated/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || 'file:./dev.db'
})

// Wir definieren einen globalen Typ für den Prisma-Client, 
// um TypeScript-Fehler zu vermeiden.
const globalForPrisma = global as unknown as { prisma: PrismaClient }

// Singleton-Pattern: In Next.js (Entwicklungsmodus) verhindert dies, 
// dass bei jedem "Hot Reload" eine neue Datenbankverbindung geöffnet wird.
export const prisma = new PrismaClient({adapter});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma