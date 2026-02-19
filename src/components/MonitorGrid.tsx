// src/components/MonitorGrid.tsx
"use client";

import { useState, useMemo } from 'react';
import { SlidersHorizontal, ArrowUpDown, Monitor as MonitorIcon } from 'lucide-react';
import MonitorCard from "./MonitorCard";
import MonitorDetails from "./MonitorDetails";

export default function MonitorGrid({ monitors, gpu }: { monitors: any[]; gpu: any }) {
  const [selectedMonitor, setSelectedMonitor] = useState<any>(null);
  const [filterPanel, setFilterPanel] = useState<string>("Alle");
  const [sortBy, setSortBy] = useState<string>("recommended");

  // Die Filter- und Sortierlogik
  const filteredMonitors = useMemo(() => {
    let result = [...monitors];

    // 1. Filtern nach Panel
    if (filterPanel !== "Alle") {
      result = result.filter(m => m.panel.toLowerCase().includes(filterPanel.toLowerCase()));
    }

    // 2. Sortieren
    if (sortBy === "price-asc") {
      result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    } else if (sortBy === "hz-desc") {
      result.sort((a, b) => b.hz - a.hz);
    }

    return result;
  }, [monitors, filterPanel, sortBy]);

  const lowestPrice = filteredMonitors.length > 0 
    ? Math.min(...filteredMonitors.map(m => parseFloat(m.price))) 
    : 0;

  return (
    <>
      {/* FILTER BAR */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-12 p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex items-center gap-2 text-slate-400 text-sm font-bold uppercase tracking-wider px-2">
            <SlidersHorizontal size={16} /> Filter:
          </div>
          <select 
            className="bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
            value={filterPanel}
            onChange={(e) => setFilterPanel(e.target.value)}
          >
            <option value="Alle">Alle Panel-Typen</option>
            <option value="IPS">IPS</option>
            <option value="OLED">OLED</option>
            <option value="VA">VA</option>
          </select>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex items-center gap-2 text-slate-400 text-sm font-bold uppercase tracking-wider px-2">
            <ArrowUpDown size={16} /> Sortierung:
          </div>
          <select 
            className="bg-slate-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recommended">Empfohlen</option>
            <option value="price-asc">Günstigster Preis</option>
            <option value="price-desc">Höchster Preis</option>
            <option value="hz-desc">Höchste Hz</option>
          </select>
        </div>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMonitors.map((monitor) => (
          <div key={monitor.id} onClick={() => setSelectedMonitor(monitor)} className="cursor-pointer">
            <MonitorCard 
              monitor={monitor} 
              gpuTargetRes={gpu.targetRes}
              isPriceTip={parseFloat(monitor.price) === lowestPrice && filteredMonitors.length > 1}
            />
          </div>
        ))}
      </div>

      {/* EMPTY STATE */}
      {filteredMonitors.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed border-slate-200 dark:border-zinc-800 rounded-3xl">
          <MonitorIcon className="mx-auto text-slate-300 mb-4" size={48} />
          <p className="text-slate-500 italic">Keine Monitore mit diesen Filtern gefunden.</p>
        </div>
      )}

      {selectedMonitor && (
        <MonitorDetails monitor={selectedMonitor} onClose={() => setSelectedMonitor(null)} />
      )}
    </>
  );
}