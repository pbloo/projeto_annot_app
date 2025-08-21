// 1. Importa o express:
const express = require("express");

// 2. Cria aplicação:
const app = express();

// 3. Define uma rota GET na URL "/":
app.get("/", (req, res) => {
    res.send("Hello World com Express");
});

// 4. Coloca o servidor pra "escutar" na porta 3000
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});

