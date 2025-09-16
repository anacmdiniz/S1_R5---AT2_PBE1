const express = require('express'); // para criar servidor
const app = express();
const PORT = 8081;
const fs = require('fs'); // ler e escrever arquivos

app.use(express.json()); // receber JSON no body

// rota para cadastrar novo usuário
app.post('/usuarios/novo', (req, res) => {
    try {
        const {nome, email, senha } = req.body; // dados do body

        // se arquivo não existe, cria vazio
        if (!fs.existsSync("./usuarios.json")) {
            fs.writeFileSync("./usuarios.json", "[]");
        }

        // lê e converte para JSON
        const usuarios = fs.readFileSync("./usuarios.json", "utf-8");
        const usuariosJson = JSON.parse(usuarios);

        // validação do nome, email e senha digitados
        if (nome.length < 3) {return res.status(400).send("Nome inválido");}
        if (!email.includes("@")) {return res.status(400).send("Email inválido");}
        if (senha.length < 4) {return res.status(400).send("Senha inválida");}

        // cria um novo usuário
        const novoUsuario = { nome, email, senha };

        // adiciona no array e salva no arquivo
        usuariosJson.push(novoUsuario);
        fs.writeFileSync("./usuarios.json", JSON.stringify(usuariosJson, null, 4));

        // Retorna sucesso
        res.status(201).json({ novoUsuario });

    } catch (error) {
        res.status(500).json({ errorMessage: error }); // Erro interno
    }
})

// Inicia servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})
