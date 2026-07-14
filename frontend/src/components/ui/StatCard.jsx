// src/components/ui/StatCard.jsx
import React from 'react';
import { motion } from 'framer-motion';

export default function StatCard({ title, value, prefix = "R$", isNegative = false, isHighlight = false, icon: Icon, delay = 0 }) {
  const textColor = isNegative ? 'text-rose-400' : isHighlight ? 'text-cyan-400' : 'text-emerald-400';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 shadow-inner hover:border-emerald-500/30 transition-all group flex gap-4 items-center"
    >
      {Icon && (
        <div className={`p-2 rounded-xl border ${isNegative ? 'border-rose-800 bg-rose-950' : 'border-emerald-800 bg-emerald-950'} group-hover:scale-105 transition-transform`}>
            <Icon className={`w-6 h-6 ${isNegative ? 'text-rose-400' : 'text-emerald-400'}`} />
        </div>
      )}
      <div>
        <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">{title}</span>
        <span className={`text-3xl font-extrabold block mt-1 leading-none tracking-tight ${textColor}`}>
          {prefix} {value.toFixed(2)}
        </span>
      </div>
    </motion.div>
  );
}