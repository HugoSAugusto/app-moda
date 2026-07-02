const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.db");

db.serialize(()=> {
    db.run(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT,
            email TEXT UNIQUE,
            senha TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS lojas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            usuario_id INTEGER,
            nome_loja TEXT,
            descricao TEXT,
            whatsapp TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS produtos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            loja_id INTEGER,
            nome TEXT,
            descricao TEXT,
            preco REAL NOT NULL,
            preco_promocional REAL,
            categoria TEXT,
            imagem TEXT,
            destaque INTEGER DEFAULT 0,
            inicio_promocao TEXT,
            fim_promocao TEXT,
            FOREIGN KEY (loja_id)
            REFERENCES lojas(id)
        )
    `);
})

module.exports = db;
