// src/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares essenciais
app.use(cors());
app.use(express.json()); // Permite que o Express entenda JSON enviado no corpo da requisição

// Nosso "Banco de Dados" temporário (Lista na memória do servidor)
let transactions = [
  { id: 1, description: 'Salário de Teste', value: 3000, type: 'entrada', category: 'Trabalho', date: '2026-07-14' },
  { id: 2, description: 'Lanche', value: 45, type: 'saida', category: 'Desnecessário', date: '2026-07-14' }
];

// --- ROTAS DA API ---

// 1. Rota de teste (Para ver no navegador)
app.get('/', (req, res) => {
  res.send('O backend do SmartFinance está online e pronto! 🚀');
});

// 2. GET: Listar todas as transações
app.get('/api/transactions', (req, res) => {
  res.status(200).json(transactions);
});

// 3. POST: Adicionar uma nova transação
app.post('/api/transactions', (req, res) => {
  const { description, value, type, category, date } = req.body;

  if (!description || !value || !type || !category) {
    return res.status(400).json({ message: 'Por favor, preencha todos os campos obrigatórios.' });
  }

  const newTransaction = {
    id: Date.now(), // Gera um ID único simples baseado no tempo
    description,
    value: parseFloat(value),
    type,
    category,
    date: date || new Date().toISOString().split('T')[0]
  };

  transactions.unshift(newTransaction); // Adiciona no início da lista
  res.status(201).json(newTransaction);
});

// 4. DELETE: Remover uma transação pelo ID
app.delete('/api/transactions/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = transactions.length;

  // Filtra a lista removendo o item com o ID correspondente
  transactions = transactions.filter(t => t.id !== parseInt(id));

  if (transactions.length === initialLength) {
    return res.status(404).json({ message: 'Transação não encontrada.' });
  }

  res.status(200).json({ id: parseInt(id), message: 'Transação deletada com sucesso.' });
});

// Inicialização do Servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`⚡ Servidor rodando redondinho na porta ${PORT}`);
});