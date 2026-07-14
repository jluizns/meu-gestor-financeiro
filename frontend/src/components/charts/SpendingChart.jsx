// src/components/charts/SpendingChart.jsx
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { LightBulbIcon } from '@heroicons/react/24/outline';

export default function SpendingChart({ unnecessary, essential }) {
  const data = useMemo(() => [
    { name: 'Essencial', value: essential, color: '#10b981' }, 
    { name: 'Desnecessário', value: unnecessary, color: '#f97316' }, 
  ], [unnecessary, essential]);

  const total = unnecessary + essential;
  const unnecessaryPercent = total > 0 ? (unnecessary / total) * 100 : 0;
  const savedPercent = Math.max(0, 100 - unnecessaryPercent);

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-1">
        <LightBulbIcon className="w-5 h-5 text-amber-400 animate-pulse" />
        <h3 className="font-bold text-slate-100 text-base tracking-tight">
          Diagnóstico de Gastos
        </h3>
      </div>
      <p className="text-xs text-slate-400 mb-6">Proporção do seu capital de saída.</p>

      {total > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Gráfico */}
          <div className="md:col-span-5 h-44 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={68}
                  paddingAngle={4}
                  dataKey="value"
                  cornerRadius={4}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} className="focus:outline-none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', fontSize: '11px' }}
                  itemStyle={{ color: '#f1f5f9' }}
                  formatter={(value) => `R$ ${value.toFixed(2)}`}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Texto centralizado e corrigido */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Poupo</span>
              <span className="text-2xl font-black text-slate-100 leading-none my-0.5">
                {savedPercent.toFixed(0)}%
              </span>
              <span className="text-[9px] text-emerald-400 font-medium">do total</span>
            </div>
          </div>

          {/* Legenda compacta */}
          <div className="md:col-span-7 space-y-3">
            <div className="flex items-center justify-between bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs text-slate-300 font-medium">Gastos Essenciais</span>
              </div>
              <span className="font-bold text-sm text-emerald-400 font-mono">R$ {essential.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                <span className="text-xs text-slate-300 font-medium">Desnecessários</span>
              </div>
              <span className="font-bold text-sm text-orange-400 font-mono">R$ {unnecessary.toFixed(2)}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-32 flex items-center justify-center border border-dashed border-slate-800 rounded-xl bg-slate-950/20 text-center p-4">
          <p className="text-xs text-slate-500">Insira transações para gerar o diagnóstico de gastos.</p>
        </div>
      )}
    </div>
  );
}