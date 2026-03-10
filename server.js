const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors()); // Permite que o Front-end acesse a API
app.use(express.json()); // Permite receber dados em formato JSON no corpo das requisições

// Configuração da Conexão com o Banco de Dados
// ATENÇÃO: Ajuste 'user' e 'password' conforme o seu MySQL local
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Usuário padrão
    password: '',      // Coloque sua senha aqui (se não tiver, deixe vazio '')
    database: 'sistema_catalogo'
});

// Conectar ao Banco
db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados:', err);
        return;
    }
    console.log('✅ Conectado ao banco de dados MySQL!');
});

// --- ROTAS DA API (CRUD) ---

// 1. CREATE - Cadastrar filme ou série
app.post('/items', (req, res) => {
    const { titulo, tipo, genero, ano, avaliacao } = req.body;
    const sql = "INSERT INTO catalogo (titulo, tipo, genero, ano, avaliacao) VALUES (?, ?, ?, ?, ?)";
    
    db.query(sql, [titulo, tipo, genero, ano, avaliacao], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.status(201).json({ message: "Cadastrado com sucesso!", id: result.insertId });
    });
});

// 2. READ - Listar todos os títulos
app.get('/items', (req, res) => {
    const sql = "SELECT * FROM catalogo";
    db.query(sql, (err, data) => {
        if (err) return res.status(500).json(err);
        return res.json(data);
    });
});

// 3. UPDATE - Atualizar gênero e avaliação (Conforme requisito)
app.put('/items/:id', (req, res) => {
    const { genero, avaliacao } = req.body;
    const { id } = req.params;
    const sql = "UPDATE catalogo SET genero = ?, avaliacao = ? WHERE id = ?";
    
    db.query(sql, [genero, avaliacao, id], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.json({ message: "Dados atualizados com sucesso!" });
    });
});

// 4. DELETE - Excluir título
app.delete('/items/:id', (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM catalogo WHERE id = ?";
    
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.json({ message: "Título removido com sucesso!" });
    });
});

// Iniciar o Servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});