require("dotenv").config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

let cadastros = [];
let proximoID = 1;

app.use(express.json());

function emailValido(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function telefoneValido(telefone) {
    const regex = /^\d{10,11}$/;
    return regex.test(telefone);
}

function validarCadastro(req,res,next) {
    const { nome, email, telefone, mensagem } = req.body;

    if (!nome || nome.length < 3) {
        return res.status(400).json({ 
            error: "O nome é obrigatório e deve conter pelo menos 3 caracteres." });
    }

    if (!email || !emailValido(email)) {
        return res.status(400).json({ 
            error: "email invalido." });
    }

    if (!telefone || !telefoneValido(telefone)) {
        return res.status(400).json({ 
            error: "telefone invalido." });
    }

     if (mensagem && mensagem.length > 500) {
        return res.status(400).json({ 
            error: "A mensagem deve conter no máximo 500 caracteres." });
    }

    next();
}

app.get("/", (req, res) => {
    res.send("API RODANDO!");
});

app.post("/", (req, res) => {
    res.status(400).json({
        error: "Rota invalida para cadastro."
    });
});

app.get("/cadastros", (req, res) => {
    res.json(cadastros);
});

app.get("/cadastro", (req, res) => {
    res.json({
        message: "cadastro ",
        total: cadastros.length,
        itens: cadastros
    });
});

function criarCadastro(req, res) {
    const { nome, email,telefone,mensagem } = req.body;

    const novoCadastro = {
        id: proximoID++,
        nome,
        email,
        telefone,
        mensagem: mensagem || null
    };
    cadastros.push(novoCadastro)
    res.status(201).json({
        message: "Cadastro enviado com sucesso!",
        cadastro: novoCadastro,
    })
}

app.post("/cadastros", validarCadastro, criarCadastro);

app.post("/cadastro", validarCadastro, criarCadastro);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});