const express = require("express");
const router = express.Router();
const db = require("../database/database");

router.post("/lojas", (req, res) => {

    const {
        usuario_id,
        nome_loja,
        descricao,
        whatsapp
    } = req.body;

    db.run(
        `
        INSERT INTO lojas
        (
            usuario_id,
            nome_loja,
            descricao,
            whatsapp
        )
        VALUES (?, ?, ?, ?)
        `,
        [
            usuario_id,
            nome_loja,
            descricao,
            whatsapp
        ],
        function(err) {

            if (err) {
                return res.status(500).json({
                    erro: err.message
                });
            }

            res.json({
                id: this.lastID
            });

        }
    );

});

router.get("/lojas/usuario/:id", (req, res) => {

    const { id } = req.params;

    db.get(
        `
        SELECT *
        FROM lojas
        WHERE usuario_id = ?
        `,
        [id],
        (err, loja) => {

            if (err) {
                return res.status(500).json({
                    erro: err.message
                });
            }

            res.json(loja);

        }
    );

});

router.put("/lojas/:id", (req, res) => {

    const { id } = req.params;

    const {
        nome_loja,
        descricao,
        whatsapp
    } = req.body;

    db.run(
        `
        UPDATE lojas
        SET
            nome_loja = ?,
            descricao = ?,
            whatsapp = ?
        WHERE id = ?
        `,
        [
            nome_loja,
            descricao,
            whatsapp,
            id
        ],
        function(err) {

            if (err) {
                return res.status(500).json({
                    erro: err.message
                });
            }

            res.json({
                sucesso: true
            });

        }
    );

});

module.exports = router;