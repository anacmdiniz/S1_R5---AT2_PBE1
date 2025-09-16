const express = require('express'); // importa o express
const { getSystemErrorMessage } = require('util');
const app = express();
const PORT = 8081; // porta do servidor
app.use(express.json());


// rota para cadastrar alunos e calcular média
app.post('/alunos', (req, res) => {
    try {
        const { nome, notas } = req.body; // recebe os dados do corpo da requisição

        // validações básicas
        if (notas.length == 0) {
            return res.status(400).json({ message: "Nenhum valor enviado" });
        }
        if (nome == undefined || nome == "" || nome == null) {
            return res.status(400).json({ message: "Insira o nome do aluno!" });
        }

        // soma e cálculo da média
        let soma = 0;
        notas.forEach(nota => {
            soma += nota
        });
        let media = soma / notas.length;

        // situação do aluno usando operador ternário
        let situacao = media >= 6 ? "Aprovado" : "Reprovado";

        // monta resposta
        const resposta = {
            nome: nome,
            media: media,
            situacao: situacao
        }

        res.status(201).json(resposta); // envia resposta JSON com status 201

    } catch (error) {
        // tratamento de erros do servidor
        console.error(`Erro:`, error);
        res.status(500).json({ errorMessage: error });
    }
})


// inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})
