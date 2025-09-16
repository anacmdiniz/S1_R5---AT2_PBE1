const express = require('express'); // importa o Express
const { getSystemErrorMessage } = require('util'); 
const app = express(); 
const PORT = 8081; // define a porta do servidor

app.use(express.json()); // habilita o uso de JSON


// rota POST para calcular a soma
app.post('/soma', (req, res) => {
    try {
        const { valores } = req.body;

        // faz a soma dos elementos do array
        let soma = valores.reduce((acumulador, valorAtual) => {
            if(!isNaN(valorAtual)){//ignora os valores não numéricos e soma o restante
                
                return acumulador + valorAtual
            }
            return acumulador + 0;
        }, 0);

        console.log(soma);

        // soma como resposta JSON com status 201
        res.status(201).json({soma : soma});//retorna o resultado da soma

    } catch (error) {
        // tratamento de erros
        console.error(`Erro:`, error);
        res.status(500).json({ errorMessage: error });
    }
});


// inicia o servidor na porta definida
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
});
