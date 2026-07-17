// src/App.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

import Header from './components/layout/Header';
import StatCard from './components/ui/StatCard';
import GoalMeter from './components/ui/GoalMeter';
import SpendingChart from './components/charts/SpendingChart';
import TransactionForm from './components/forms/TransactionForm';

import { 
  CurrencyDollarIcon, 
  ArrowTrendingDownIcon, 
  ArrowTrendingUpIcon, 
  BriefcaseIcon, 
  TrashIcon 
} from '@heroicons/react/24/outline';

const API_URL = 'http://localhost:3001/api/transactions';

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Buscar transações do Backend ao carregar o App
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao buscar dados do servidor');
        const data = await response.json();
        setTransactions(data);
      } catch (error) {
        console.error(error);
        toast.error('Não foi possível carregar as transações do servidor.');
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // 2. Cálculos financeiros com useMemo
  const stats = useMemo(() => {
    let income = 0;
    let expenses = 0;
    let extraIncome = 0;
    let unnecessaryExpenses = 0;
    let essentialExpenses = 0;

    transactions.forEach(t => {
      if (t.type === 'entrada') {
        income += t.value;
        if (t.category === 'Serviço Extra') {
          extraIncome += t.value;
        }
      } else {
        expenses += t.value;
        if (t.category === 'Desnecessário') {
          unnecessaryExpenses += t.value;
        } else {
          essentialExpenses += t.value;
        }
      }
    });

    const wallet = income - expenses;

    return { income, expenses, wallet, extraIncome, unnecessaryExpenses, essentialExpenses };
  }, [transactions]);

  // 3. Adicionar transação enviando via POST para o Backend
  const addTransaction = async (newTransaction) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTransaction)
      });

      if (!response.ok) throw new Error('Erro ao salvar transação');
      
      const savedTransaction = await response.json();
      setTransactions([savedTransaction, ...transactions]); // Atualiza o estado local
    } catch (error) {
      console.error(error);
      toast.error('Erro ao salvar no servidor.');
    }
  };

  // 4. Deletar transação enviando via DELETE para o Backend
  const deleteTransaction = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Erro ao deletar transação');

      setTransactions(transactions.filter(t => t.id !== id));
      toast.success('Transação removida!');
    } catch (error) {
      console.error(error);
      toast.error('Erro ao deletar transação.');
    }
  };

  return (
    <div className="relative min-h-screen p-4 font-sans antialiased bg-slate-950 text-slate-100 md:p-8">
      <Toaster 
        position="top-right" 
        toastOptions={{ 
          style: { 
            background: '#0f172a', 
            color: '#f1f5f9', 
            border: '1px solid #1e293b', 
            borderRadius: '12px',
            fontSize: '14px'
          } 
        }}
      />
      
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        <Header />

        <main className="grid items-start grid-cols-1 gap-6 lg:grid-cols-12 md:gap-8">
          
          <div className="self-start lg:col-span-5 xl:col-span-4">
            <TransactionForm onAddTransaction={addTransaction} />
          </div>

          <section className="space-y-6 lg:col-span-7 xl:col-span-8">
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard title="Carteira Total" value={stats.wallet} icon={CurrencyDollarIcon} isNegative={stats.wallet < 0} delay={1} />
              <StatCard title="Ganhos Extras" value={stats.extraIncome} icon={BriefcaseIcon} isHighlight={true} delay={2} />
              <StatCard title="Total Gastos" value={stats.expenses} prefix="- R$" icon={ArrowTrendingDownIcon} isNegative={true} delay={3} />
            </div>

            <SpendingChart essential={stats.essentialExpenses} unnecessary={stats.unnecessaryExpenses} />

            <GoalMeter walletBalance={stats.wallet} />

            {/* Histórico */}
            <div className="p-6 border shadow-xl bg-slate-900/60 border-slate-800/80 rounded-2xl">
              <h3 className="flex items-center gap-2 mb-4 text-sm font-bold tracking-tight text-slate-100">
                <CurrencyDollarIcon className="w-5 h-5 text-emerald-400" />
                Histórico de Transações
              </h3>
              
              <div className="overflow-hidden">
                {loading ? (
                  <div className="py-8 text-xs text-center text-slate-500">
                    Carregando dados do servidor...
                  </div>
                ) : transactions.length > 0 ? (
                  <div className="pr-1 space-y-1 overflow-y-auto divide-y divide-slate-800/40 max-h-72">
                    <AnimatePresence>
                      {transactions.map((t, index) => (
                        <motion.div 
                          key={t.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-between px-2 py-3 transition-colors rounded-lg hover:bg-slate-800/20 group"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-1.5 rounded-lg border ${t.type === 'entrada' ? 'border-emerald-800 bg-emerald-950/40' : 'border-slate-800 bg-slate-900/60'}`}>
                              {t.category === 'Trabalho' ? <BriefcaseIcon className="w-4 h-4 text-emerald-400" /> :
                              t.type === 'entrada' ? <ArrowTrendingUpIcon className="w-4 h-4 text-emerald-400" /> :
                              t.category === 'Desnecessário' ? <TrashIcon className="w-4 h-4 text-orange-400" /> :
                              <ArrowTrendingDownIcon className="w-4 h-4 text-slate-500" />}
                            </div>
                            <div>
                              <p className="text-xs font-semibold tracking-tight text-slate-200">{t.description}</p>
                              <span className="text-[10px] text-slate-500 font-mono">{t.date}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                              t.category === 'Serviço Extra' ? 'bg-cyan-500/10 text-cyan-400' :
                              t.category === 'Trabalho' ? 'bg-purple-500/10 text-purple-400' :
                              t.category === 'Desnecessário' ? 'bg-orange-500/10 text-orange-400' : 'bg-slate-800 text-slate-400'
                            }`}>
                              {t.category}
                            </span>
                            <span className={`font-bold text-xs font-mono ${t.type === 'entrada' ? 'text-emerald-400' : 'text-slate-300'}`}>
                              {t.type === 'entrada' ? '+' : '-'} R$ {t.value.toFixed(2)}
                            </span>
                            
                            {/* Botão para Deletar a Transação */}
                            <button 
                              onClick={() => deleteTransaction(t.id)}
                              className="p-1 transition-colors rounded opacity-0 text-slate-600 hover:text-red-400 group-hover:opacity-100 focus:opacity-100"
                              title="Remover Registro"
                            >
                              <TrashIcon className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                ) : (
                  <div className="py-8 text-center border border-dashed border-slate-800 rounded-xl bg-slate-950/20">
                    <p className="text-xs text-slate-500">Nenhum registro encontrado.</p>
                  </div>
                )}
              </div>
            </div>

          </section>
        </main>
        
        <footer className="mt-12 py-6 border-t border-slate-900 text-center text-[10px] text-slate-600">
          <p>&copy; 2026 SmartFinance Hub. Projetado para todas as telas.</p>
        </footer>
      </div>
    </div>
  );
}