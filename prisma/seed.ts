import { PrismaClient } from '../src/generated/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as fs from 'fs';
import * as path from 'path';
import 'dotenv/config';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
console.log(process.env.DATABASE_URL); // Debug-Ausgabe, um sicherzustellen, dass die URL geladen wird

// Der Konstruktor DARF NICHT LEER SEIN in Prisma 7 + ESM
const prisma = new PrismaClient({adapter});

async function main() {
  // Pfad zur JSON Datei
  const dataPath = path.join(process.cwd(), 'prisma', 'data.json');
  const fileContent = fs.readFileSync(dataPath, 'utf-8');
  const { gpus, monitors } = JSON.parse(fileContent);

  console.log("Cleanup: Alte Daten löschen...");
  await prisma.gpu.deleteMany();
  await prisma.monitor.deleteMany();

  console.log(`Importiere ${gpus.length} GPUs und ${monitors.length} Monitore...`);

  // Bulk Import
  await prisma.gpu.createMany({ data: gpus });
  await prisma.monitor.createMany({ data: monitors });

  console.log('Datenbank erfolgreich befüllt! 🌱');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());