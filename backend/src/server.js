// src/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('../db');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// --- CRIAÇÃO DA TABELA AUTOMÁTICA ---
const createTable = async () => {
  try {
    const query = `
      CREATE TABLE IF NOT EXISTS transactions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        description VARCHAR(255) NOT NULL,
        value DOUBLE NOT NULL,
        type ENUM('entrada', 'saida') NOT NULL,
        category VARCHAR(255) NOT NULL,
        date VARCHAR(10) NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await db.query(query);
    console.log('🗂️ Tabela "transactions" verificada/criada no MySQL!');
  } catch (error) {
    console.error('❌ Erro ao criar tabela no MySQL:', error.message);
  }
};
createTable();

// --- ROTAS DA API ---

// 1. GET: Buscar todas as transações (Ordenadas pelas mais recentes)
app.get('/api/transactions', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM transactions ORDER BY createdAt DESC');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar transações', error: error.message });
  }
});

// 2. POST: Criar uma nova transação no banco
app.post('/api/transactions', async (req, res) => {
  const { description, value, type, category, date } = req.body;

  if (!description || !value || !type || !category) {
    return res.status(400).json({ message: 'Por favor, preencha todos os campos obrigatórios.' });
  }

  const formattedDate = date || new Date().toISOString().split('T')[0];

  try {
    const query = 'INSERT INTO transactions (description, value, type, category, date) VALUES (?, ?, ?, ?, ?)';
    const [result] = await db.query(query, [description, parseFloat(value), type, category, formattedDate]);

    // Retorna o objeto recém-criado junto com o ID gerado pelo MySQL
    res.status(201).json({
      id: result.insertId,
      description,
      value: parseFloat(value),
      type,
      category,
      date: formattedDate
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao salvar transação', error: error.message });
  }
});

// 3. DELETE: Remover uma transação pelo ID
app.delete('/api/transactions/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query('DELETE FROM transactions WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Transação não encontrada.' });
    }

    res.status(200).json({ id: parseInt(id), message: 'Transação deletada com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar transação', error: error.message });
  }
});

// Inicialização do Servidor (Certifique-se de usar a porta do seu .env)
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`⚡ Servidor rodando redondinho na porta ${PORT}`);
});