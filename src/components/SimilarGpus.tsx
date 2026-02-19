import { prisma } from "@/lib/prisma";
import { Cpu } from 'lucide-react';
import Link from 'next/link';

interface SimilarGpusProps {
  currentGpuId: string;
  currentRank: number;
}

export default async function SimilarGpus({ currentGpuId, currentRank }: SimilarGpusProps) {
  // Suche nach Karten in der gleichen Leistungsklasse (+/- 10 im Rank)
  const similarGpus = await prisma.gpu.findMany({
    where: {
      NOT: { id: currentGpuId },
      rank: {
        gte: currentRank - 10,
        lte: currentRank + 10,
      }
    },
    take: 4,
    orderBy: { rank: 'asc' }
  });

  if (similarGpus.length === 0) return null;

  return (
    <section className="mt-32 pt-20 border-t border-slate-200 dark:border-zinc-800">
      <div className="text-3xl font-bold mb-10 text-center">Ähnliche Grafikkarten-Setups</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {similarGpus.map((simGpu) => (
          <Link 
            key={simGpu.id}
            href={`/monitor-fuer/${simGpu.slug}`}
            className="group p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800 hover:border-blue-500 transition-all text-center shadow-sm hover:shadow-md"
          >
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Cpu className="text-blue-600" size={20} />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
              {simGpu.name}
            </h3>
            <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-widest font-bold">
              Leistungs-Rank #{simGpu.rank}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}