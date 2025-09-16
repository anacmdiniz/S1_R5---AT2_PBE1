const express = require('express'); // importa o Express
const { getSystemErrorMessage } = require('util'); 
const app = express(); 
const PORT = 8081; // define a porta do servidor

app.use(express.json()); // habilita o uso de JSON


// rota POST para calcular a soma
app.post('/soma', (req, res) => {
    try {
        const { numeros } = req.body;

        // faz a soma de todos os elementos do array usando reduce
        let soma = numeros.reduce((acumulador, numeroAtual) => {
            if(isNaN(numeroAtual)){
                return res.status(400).json({message: "Valor inválido!"})
            }
            return acumulador + numeroAtual
        }, 0);

        // soma como resposta JSON com status 201
        res.status(201).json({soma : soma
        });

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
