// src/components/layout/Header.jsx
import React from 'react';
import { CurrencyDollarIcon } from '@heroicons/react/24/outline';

export default function Header() {
  return (
    <header className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 md:p-0">
      <div className="flex items-center gap-3">
        <div className="bg-emerald-950 border border-emerald-800 rounded-2xl p-3 shadow-inner shadow-emerald-500/20">
          <CurrencyDollarIcon className="w-8 h-8 text-emerald-400" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent tracking-tighter">
            SmartFinance Hub
          </h1>
          <p className="text-slate-400 text-sm mt-1">Sua carteira inteligente com diagnósticos avançados.</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-medium px-3 py-1 bg-slate-900 border border-slate-800 text-emerald-400 rounded-full shadow">
          Local Development Active
        </span>
      </div>
    </header>
  );
}