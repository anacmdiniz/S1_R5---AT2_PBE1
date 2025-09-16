const express = require('express');
const { getSystemErrorMessage } = require('util');
const app = express();
const PORT = 8081;
const fs = require('fs');
app.use(express.json());




app.post('/usuarios/novo', (req, res) => {
    try {
        const {nome, email, senha } = req.body;

        if (!fs.existsSync("./usuarios.json")) {
            fs.writeFileSync("./usuarios.json", "[]");
        }

        const usuarios = fs.readFileSync("./usuarios.json", "utf-8");

        const usuariosJson = JSON.parse(usuarios);

        if (nome.length < 3) {
            return res.status(400).send("O nome precisa ter no mínimo 3 caracteres ");
        }

        if (!email.includes("@")) {
            return res.status(400).send("O email deve conter @");
        }

        if (senha.length < 4) {
            return res.status(400).send("A senha precisa ter no mínimo 4 caracteres");

        }

        const novoUsuario = {
            nome : nome,
            email : email,
            senha : senha
        }


        usuariosJson.push(novoUsuario);


        fs.writeFileSync("./usuarios.json", JSON.stringify(usuariosJson, null, 4));

        res.status(201).json({ novoUsuario : usuariosJson }); //retorna o sucesso do login

    } catch (error) {

        console.error(`Erro:`, error);
        res.status(500).json({ errorMessage: error });//status 500 para erros

    }
})
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);

})
