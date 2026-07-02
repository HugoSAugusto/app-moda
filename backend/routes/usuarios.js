const express = require("express")
const router = express.Router()
const db = require("../database/database")

router.post("/usuarios", (req, res) => {
    const { nome, email, senha } = req.body;

    db.run(
        `
        INSERT INTO usuarios 
        (nome, email, senha)
        VALUES (?, ?, ?)
        `,
        [nome, email, senha],
        function(err) {

            if (err) {
                return res.status(500).json({
                    erro: err.message
                });
            }

            res.json({
                id: this.lastID,
                nome,
                email
            })
        }
    )
})

router.get("/usuarios", (req, res) =>{
    db.all(
        "SELECT * FROM usuarios",
        [],
        (err, rows) => {
            if (err){
                return res.status(500).json({
                    err: err.message
                });
            }

            res.json(rows)
        }
    )
})

router.post("/login", (req, res) => {

    const { email, senha } = req.body;

    db.get(
        `
        SELECT *
        FROM usuarios
        WHERE email = ? AND senha = ?
        `,
        [email, senha],
        (err, usuario) => {

            if (err) {
                return res.status(500).json({
                    erro: err.message
                });
            }

            if (!usuario) {
                return res.status(401).json({
                    erro: "Usuário ou senha inválidos"
                });
            }

            db.get(
                `
                SELECT *
                FROM lojas
                WHERE usuario_id = ?
                `,
                [usuario.id],
                (err, loja) => {

                    if (err) {
                        return res.status(500).json({
                            erro: err.message
                        });
                    }

                    res.json({
                        ...usuario,
                        lojaExiste: !!loja
                    });

                }
            );

        }
    );

});

module.exports = router;