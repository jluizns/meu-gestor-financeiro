const mysql = require('mysql2');
require('dotenv').config();

// Criamos um pool de conexões usando as variáveis do .env
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: {
        rejectUnauthorized: false // Necessário para aceitar a conexão SSL do Aiven de forma simples
    }
});

// Testar a conexão assim que o servidor iniciar
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Erro ao conectar no MySQL do Aiven:', err.message);
    } else {
        console.log('🚀 Conexão com o MySQL do Aiven estabelecida com sucesso!');
        connection.release();
    }
});

module.exports = pool.promise();