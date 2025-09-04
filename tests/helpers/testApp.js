const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

// Importar rotas
const authRoutes = require("../../backend/src/routes/auth");

// Configurar app para testes
const app = express();

// Middlewares básicos
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting mais permissivo para testes
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minuto
  max: 100, // Limite de 100 requests por minuto nos testes
  message: "Muitas tentativas, tente novamente em 1 minuto",
});

app.use(limiter);

// Rotas
app.use("/api/auth", authRoutes);

// Middleware de erro global
app.use((err, req, res, next) => {
  // Silenciar logs nos testes
  if (process.env.NODE_ENV !== "test") {
    console.error(err.stack);
  }

  // Se for um AppError (erro operacional)
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // Erro interno do servidor
  res.status(500).json({
    success: false,
    message: "Algo deu errado!",
    ...(process.env.NODE_ENV === "development" && { error: err.message }),
  });
});

// Rota de health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

module.exports = app;
