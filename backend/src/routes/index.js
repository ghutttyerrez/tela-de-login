const express = require("express");
const authRoutes = require("./auth");

const router = express.Router();

// Rota de saúde
router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "API funcionando!",
    timestamp: new Date().toISOString(),
  });
});

// Rotas de autenticação
router.use("/auth", authRoutes);

module.exports = router;
