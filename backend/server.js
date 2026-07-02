const express = require("express")
const cors = require("cors");

const db = require("./database/database")

const usuariosRoutes = require("./routes/usuarios")
const lojasRoutes = require("./routes/lojas")
const produtosRoutes = require("./routes/produtos")

const app = express()

app.use("/uploads", express.static("uploads"))

app.use(cors());
app.use(express.json())

app.use("/", usuariosRoutes)
app.use("/", lojasRoutes)
app.use("/", produtosRoutes)

app.listen(3000, () => {
    console.log("okay")
})