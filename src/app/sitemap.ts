import type { MetadataRoute } from 'next';
import { prisma } from "@/lib/prisma";

// Wir nutzen ein explizites 'export default', 
// aber verzichten auf komplexe Re-Exports.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Basis-URL (Wichtig: Muss im Browser erreichbar sein)
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  try {
    const gpus = await prisma.gpu.findMany({
      select: {
        slug: true,
        createdAt: true,
      },
    });

    const gpuPages = gpus.map((gpu) => ({
      url: `${baseUrl}/monitor-fuer/${gpu.slug}`,
      lastModified: gpu.createdAt || new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

    return [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: 1,
      },
      ...gpuPages,
    ];
  } catch (error) {
    console.error("Sitemap Generation Error:", error);
    // Fallback: Nur die Startseite zurückgeben, damit der Build nicht crasht
    return [
      {
        url: baseUrl,
        lastModified: new Date(),
      },
    ];
  }
}