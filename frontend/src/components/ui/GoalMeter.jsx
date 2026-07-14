// src/components/ui/GoalMeter.jsx
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
// Vamos usar Heroicons para consistência. Substituindo Lucide:
import { RocketLaunchIcon, FaceSmileIcon, FaceFrownIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid';

export default function GoalMeter({ walletBalance }) {
  const goalFeedback = useMemo(() => {
    const balance = walletBalance;
    const progressPercent = Math.max(0, Math.min(100, (balance / 2000) * 100));

    if (balance >= 2000) {
      return {
        text: "Meta Concluída! Você é gigante!",
        color: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30",
        progress: progressPercent,
        icon: RocketLaunchIcon,
        barColor: "bg-emerald-500"
      };
    } else if (balance >= 1000) {
      return {
        text: "Meta Parcial Concluída! Parabéns!",
        color: "text-blue-300 bg-blue-500/10 border-blue-500/30",
        progress: progressPercent,
        icon: FaceSmileIcon,
        barColor: "bg-blue-500"
      };
    } else if (balance >= 500) {
      return {
        text: "Meta Concluída... mas sem comemoração. Dá pra melhorar!",
        color: "text-amber-300 bg-amber-500/10 border-amber-500/30",
        progress: progressPercent,
        icon: FaceFrownIcon,
        barColor: "bg-amber-500"
      };
    } else {
      return {
        text: "Foco total! Você está abaixo da meta mínima de R$ 500.",
        color: "text-rose-300 bg-rose-500/10 border-rose-500/30",
        progress: progressPercent,
        icon: ExclamationTriangleIcon,
        barColor: "bg-rose-500"
      };
    }
  }, [walletBalance]);

  const FeedbackIcon = goalFeedback.icon;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-6 shadow-xl"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-200 tracking-tight flex items-center gap-2">
            <RocketLaunchIcon className="w-5 h-5 text-emerald-400" />
            Meta de Carteira Inteligente
        </h3>
        <span className="text-xs text-slate-400 font-mono">Meta Ideal: R$ 2.000,00</span>
      </div>
      
      {/* Barra de Progresso com animação */}
      <div className="w-full bg-slate-950 h-4 rounded-full overflow-hidden border border-slate-800 shadow-inner mb-5 relative">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${goalFeedback.progress}%` }}
          transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
          className={`h-full ${goalFeedback.barColor} transition-colors rounded-full shadow-lg`}
        />
        <div className="absolute inset-0 flex justify-between px-1 text-[8px] font-mono text-slate-700 items-center">
            <span>0</span>
            <span>500</span>
            <span>1000</span>
            <span>1500</span>
            <span>2000+</span>
        </div>
      </div>

      {/* Card de Feedback */}
      <div className={`border p-4 rounded-xl flex items-center gap-4 transition-all ${goalFeedback.color} shadow`}>
        <FeedbackIcon className="w-8 h-8 flex-shrink-0" />
        <div>
            <p className="font-semibold text-sm leading-tight">{goalFeedback.text}</p>
            <p className="text-xs opacity-70 mt-1">O saldo atual cobre {goalFeedback.progress.toFixed(1)}% do seu objetivo principal.</p>
        </div>
      </div>
    </motion.div>
  );
}