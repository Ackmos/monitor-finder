"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Cpu } from 'lucide-react';

interface GPUOption {
  name: string;
  slug: string;
}

export default function SearchField({ items }: { items: GPUOption[] }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GPUOption[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Filtern der Vorschläge basierend auf der Eingabe
  useEffect(() => {
    if (query.length > 1) {
      const filtered = items.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5); // Maximal 5 Vorschläge anzeigen
      setSuggestions(filtered);
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  }, [query, items]);

  // Schließen der Liste bei Klick außerhalb
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  return (
    <div className="max-w-xl mx-auto relative group" ref={wrapperRef}>
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
      
      <div className="relative flex items-center bg-white dark:bg-zinc-800 rounded-2xl border border-slate-200 dark:border-zinc-700 p-2 shadow-xl">
        <Search className="ml-4 text-slate-400" size={20} />
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Suche nach deiner Grafikkarte (z.B. RTX)..." 
          className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-lg outline-none"
        />
      </div>

      {/* VORSCHLAGSLISTE */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
          {suggestions.map((item) => (
            <button
              key={item.slug}
              onClick={() => router.push(`/check/${item.slug}`)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-left transition-colors border-b last:border-none border-slate-100 dark:border-zinc-700"
            >
              <Cpu size={18} className="text-blue-500" />
              <div>
                <p className="font-bold text-sm">{item.name}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Schnellcheck verfügbar</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}