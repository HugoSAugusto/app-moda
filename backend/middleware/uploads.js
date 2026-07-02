const multer = require("multer")
const path = require("path")

const storage = multer.diskStorage({
    destination: (req, file, cd) => {
        cd(null, "uploads/")
    },

    filename: (req, file, cd) => {
        const nome = 
            Date.now +
            path.extname(file.originalname)

        cd(null, nome)
    }
})

const upload = multer({
    storage,
    fileFilter(req, file, cd){
        const tipos = [
            "imagem/png",
            "imagem/jpeg",
            "imagem/webp"
        ];

        if(tipos.includes(file.mimetype)){
            cd(null, true);
        } else{
            cd(new Error("Formato Inválido"))
        }
    }
})

module.exports = upload;