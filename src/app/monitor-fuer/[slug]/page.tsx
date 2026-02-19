import React from 'react';
import { Metadata } from 'next';
import { prisma } from "@/lib/prisma";
import { notFound } from 'next/navigation';
import { Monitor as MonitorIcon } from 'lucide-react';


// Komponenten-Imports
import GpuHero from "@/components/GpuHero";
import MonitorGrid from "@/components/MonitorGrid";
import SimilarGpus from "@/components/SimilarGpus";
import BuyingGuide from "@/components/BuyingGuide";
import GpuSchema from "@/components/GpuSchema";

export async function generateStaticParams() {
  try {
    const gpus = await prisma.gpu.findMany({ select: { slug: true } });
    return gpus.map((gpu) => ({ slug: gpu.slug }));
  } catch (error) {
    return [];
  }
}

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // 1. Params awaiten, da es in Next.js 15 ein Promise ist
  const resolvedParams = await params; 
  const slug = resolvedParams.slug;

  const gpu = await prisma.gpu.findUnique({
    where: { 
      slug: slug // Jetzt ist der Slug nicht mehr undefined
    },
  });

  if (!gpu) return { title: "Grafikkarte nicht gefunden" };

  return {
    title: `Bester Monitor für ${gpu.name} | Ranking #${gpu.rank}`,
    description: gpu.analysisText || `Experten-Tipps für die ${gpu.name}.`,
  };
}

export default async function GpuPage({ params }: Props) {
  const { slug } = await params; // Next.js 15+

  const gpu = await prisma.gpu.findUnique({
    where: { slug },
  });

  if (!gpu) notFound();

  return (
    <main>
      <GpuSchema gpu={gpu} />
      
      {/* Dein restliches Design (h1, Textboxen etc.) */}
      <h1 className="text-4xl font-bold">Monitor für {gpu.name}</h1>
      <p className="mt-4">{gpu.analysisText}</p>
      {/* ... */}
    </main>
  );
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // 1. Sicherheits-Check
  if (!slug || slug === '%5Bslug%5D' || slug === '[slug]') return notFound();

  // 2. Daten laden (Server-Side)
  const gpu = await prisma.gpu.findUnique({ where: { slug } });
  if (!gpu) return notFound();

  // 3. Auflösungs-Algorithmus
  const resParts = gpu.targetRes.toLowerCase().split('/').map(r => r.trim());
  let compatibleResolutions = [...resParts];
  if (resParts.includes('8k')) compatibleResolutions.push('4k');
  if (resParts.includes('4k') || resParts.includes('8k')) compatibleResolutions.push('1440p');
  if (resParts.includes('1440p')) compatibleResolutions.push('1080p');

  const monitors = await prisma.monitor.findMany({
    where: {
      OR: compatibleResolutions.flatMap(res => [
        { resolution: { contains: res.toLowerCase() } },
        { resolution: { contains: res.toUpperCase() } }
      ])
    },
    orderBy: [{ resolution: 'desc' }, { price: 'asc' }]
  });

  const prices = monitors.map(m => parseFloat(m.price));
  const lowPrice = Math.min(...prices);
  const highPrice = Math.max(...prices);

  // 1. JSON-LD für das Produkt-Listing (Rich Snippets)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": `Bester Monitor für ${gpu.name}`,
    "description": `Vergleich der besten Monitore für die ${gpu.name} basierend auf Auflösung (${gpu.targetRes}) und VRAM (${gpu.vram}GB).`,
    "brand": { "@type": "Brand", "name": gpu.brand },
    "offers": {
      "@type": "AggregateOffer",
      "offerCount": monitors.length,
      "lowPrice": lowPrice,
      "highPrice": highPrice,
      "priceCurrency": "EUR"
    }
  };

  // 2. FAQ Schema (nimmt mehr vertikalen Platz bei Google ein)
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `Welche Auflösung ist ideal für die ${gpu.name}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Die ${gpu.name} ist primär für ${gpu.targetRes} optimiert, um eine flüssige Performance zu gewährleisten.`
        }
      },
      {
        "@type": "Question",
        "name": `Wie viel VRAM hat die ${gpu.name}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Diese Grafikkarte verfügt über ${gpu.vram} GB Videospeicher.`
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-50">
      {/* Skripte für Google (unsichtbar für Nutzer) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      
      {/* HEADER: Statische GPU-Infos (Server Component) */}
      <GpuHero gpu={gpu} monitorCount={monitors.length} />

      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <MonitorIcon className="text-blue-600" />
            Empfohlene Displays
          </h2>
        </div>

        {/* GRID: Interaktive Liste & Detail-Fenster (Client Component) */}
        {/* Wir übergeben die geladenen Monitore und die GPU-Infos einfach weiter */}
        <MonitorGrid monitors={monitors} gpu={gpu} />

        {/* NEU: Die Kaufberatungs-Sektion */}
        <BuyingGuide gpu={gpu} />

        {/* FOOTER: Interne Vernetzung (Server Component) */}
        <SimilarGpus currentGpuId={gpu.id} currentRank={gpu.rank} />
      </main>
    </div>
  );
}