const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const cookieParser = require("cookie-parser");
const path = require("path");

const routes = require("./routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

// Segurança
app.use(
  helmet({
    contentSecurityPolicy: false, // Desabilita CSP para desenvolvimento
  })
);

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://localhost:5500",
    ],
    credentials: true,
  })
);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
  message: { error: "Muitas tentativas. Tente novamente em 15 minutos." },
});
app.use("/api", limiter);

// Parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Servir arquivos estáticos do frontend
app.use(express.static(path.join(__dirname, "../../frontend")));

// Rotas da API
app.use("/api", routes);

// Rota principal - servir o frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../../frontend/index.html"));
});

// Error handling
app.use(errorHandler);

module.exports = app;
