// src/components/forms/TransactionForm.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { PlusCircleIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/solid';

export default function TransactionForm({ onAddTransaction }) {
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');
  const [type, setType] = useState('saida');
  const [category, setCategory] = useState('Desnecessário');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !value || value <= 0) {
      toast.error('Preencha os campos de forma correta.');
      return;
    }

    const newTransaction = {
      id: Date.now(),
      description,
      value: parseFloat(value),
      type,
      category,
      date: new Date().toISOString().split('T')[0]
    };

    onAddTransaction(newTransaction);
    toast.success('Lançamento inserido!');
    
    setDescription('');
    setValue('');
  };

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(newType === 'entrada' ? 'Trabalho' : 'Desnecessário');
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 md:p-6 shadow-xl backdrop-blur-sm">
      <h2 className="text-lg font-bold mb-5 text-slate-100 flex items-center gap-2 tracking-tight">
        <PlusCircleIcon className="w-6 h-6 text-emerald-400" />
        Novo Lançamento
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Tipo de Transação */}
        <div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">TIPO DE TRANSAÇÃO</span>
          <div className="grid grid-cols-2 gap-2 bg-slate-950/60 p-1 rounded-xl border border-slate-800/50">
            <button
              type="button"
              onClick={() => handleTypeChange('saida')}
              className={`py-2 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${type === 'saida' ? 'bg-rose-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <ArrowTrendingDownIcon className="w-3.5 h-3.5" />
              Gasto
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('entrada')}
              className={`py-2 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${type === 'entrada' ? 'bg-emerald-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <ArrowTrendingUpIcon className="w-3.5 h-3.5" />
              Entrada
            </button>
          </div>
        </div>

        {/* Descrição */}
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">DESCRIÇÃO</label>
          <input
            type="text"
            required
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder={type === 'entrada' ? 'Ex: Freelance, Salário' : 'Ex: Uber, Almoço, Luz'}
            className="w-full bg-slate-950/60 border border-slate-800/80 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
          />
        </div>

        {/* Valor */}
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">VALOR (R$)</label>
          <input
            type="number"
            required
            step="0.01"
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="0,00"
            className="w-full bg-slate-950/60 border border-slate-800/80 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition font-mono"
          />
        </div>

        {/* Categoria */}
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">CATEGORIA</label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full bg-slate-950/60 border border-slate-800/80 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition cursor-pointer"
          >
            {type === 'entrada' ? (
              <>
                <option value="Trabalho">Trabalho Principal</option>
                <option value="Serviço Extra">Serviço Extra (Freelance)</option>
                <option value="Investimentos">Rendimentos</option>
                <option value="Outros">Outros</option>
              </>
            ) : (
              <>
                <option value="Desnecessário">Desnecessário (Bobagens)</option>
                <option value="Alimentação">Alimentação</option>
                <option value="Transporte">Transporte</option>
                <option value="Moradia">Moradia</option>
                <option value="Saúde">Saúde</option>
                <option value="Lazer">Lazer</option>
              </>
            )}
          </select>
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          type="submit"
          className="w-full py-3 mt-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition shadow-lg flex items-center justify-center gap-1.5"
        >
          <PlusCircleIcon className="w-4 h-4" />
          Adicionar Registro
        </motion.button>
      </form>
    </div>
  );
}