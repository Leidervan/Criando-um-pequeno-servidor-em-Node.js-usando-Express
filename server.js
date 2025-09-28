// Servidor REST simples com Express
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para parsing JSON
app.use(express.json());

// Endpoint GET /hello - Stateless
app.get("/hello", (req, res) => {
  // Cada requisição é processada independentemente
  // Sem armazenamento de estado no servidor

  const response = {
    message: "API REST com Node.js funcionando!",
    timestamp: new Date().toISOString(),
    requestId: Math.random().toString(36).substr(2, 9), // ID único por requisição
  };

  console.log(
    `Requisição processada: ${response.requestId} em ${response.timestamp}`
  );

  // Retorna sempre a mesma estrutura, mas com dados únicos por requisição
  res.status(200).json(response);
});

// Middleware para rotas não encontradas
app.use("*", (req, res) => {
  res.status(404).json({
    error: "Endpoint não encontrado",
    message: "Use GET /hello para testar a API",
  });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor REST rodando em http://localhost:${PORT}`);
  console.log(`📋 Teste com: curl http://localhost:${PORT}/hello`);
});

// Tratamento de erros
process.on("uncaughtException", (err) => {
  console.error("Erro não capturado:", err);
  process.exit(1);
});

module.exports = app;
