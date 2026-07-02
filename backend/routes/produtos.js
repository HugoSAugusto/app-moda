const express = require("express")

const db = require("../database/database")
const router = express.Router()
const upload = require("../middleware/uploads");
const { default: produtos } = require("../../frontend/src/data/produtos");
// const imagem = req.file
// ? `uploads/${req.file.filename}` 
// : req.body.imagem;

router.post("/produtos", upload.single("imagem"), (req, res) => {
    const{
        loja_id,
        nome,
        descricao,
        preco,
        preco_promocional,
        categoria, 
        // imagem,
        destaque,
        inicio_promocao,
        fim_promocao
    } = req.body

    const imagem = req.file
        ?`uploads/${req.file.filename}`
        :null;

    db.run(
        `
        INSERT INTO produtos(
            loja_id,
            nome,
            descricao,
            preco,
            preco_promocional,
            categoria, 
            imagem,
            destaque,
            inicio_promocao,
            fim_promocao
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
            loja_id,
            nome,
            descricao,
            preco,
            preco_promocional,
            categoria, 
            imagem,
            destaque,
            inicio_promocao,
            fim_promocao
        ],
        function(err){
            if(err){
                return res.status(500).json({
                    erro: err.message
                })
            } res.json({
                id: this.lastID
            })
        }
    )
})

router.get("/produtos/loja/:id", (req, res) => {
    const {id} = req.params

    db.all(
        `
        SELECT *
        FROM produtos
        WHERE loja_id = ?
        ORDER BY id DESC
        `,
        [id],
        (err, produtos) => {
            if (err){
                return res.status(500).json({
                    erro: err.message
                })
            } res.json(produtos)
        }
    )
})

router.get("/produtos/:id", (req, res) => {
    const {id} = req.params

    db.get(
        `
        SELECT *
        FROM produtos
        WHERE id = ?    
        `,
        [id],
        (err, produto) => {
            if (err){
                return res.status(500).json({
                    erro: err.message
                })
            }

            if(!produto) {
                return res.status(400).json({
                    erro: "produto não encontrado."
                })
            }
            res.json(produto)
        }
    )
})

router.put("/produtos/:id", upload.single("imagem"), (req, res) => {
    const {id} = req.params

    const {
        loja_id,
        nome,
        descricao,
        preco,
        preco_promocional,
        categoria, 
        imagem,
        destaque,
        inicio_promocao,
        fim_promocao
    } = req.body

    db.run(
        `
        UPDATE produtos
        SET
            nome = ?,
            descricao = ?,
            preco = ?,
            preco_promocional = ?,
            categoria = ?, 
            imagem = ?,
            destaque = ?,
            inicio_promocao = ?,
            fim_promocao = ?
        
        WHERE id = ?
        `,
        [
            nome,
            descricao,
            preco,
            preco_promocional,
            categoria,
            imagem,
            destaque,
            inicio_promocao,
            fim_promocao,
            id
        ],
        function(err) {
            if(err){
                return res.status(500).json({
                    erro: err.message
                })
            } res.json({
                sucess: true
            })
        }
    )
})

module.exports = router;