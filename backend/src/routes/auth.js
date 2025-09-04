const express = require("express");
const rateLimit = require("express-rate-limit");
const authController = require("../controllers/authController");
const validation = require("../middlewares/validation");

const router = express.Router();

// Rate limit específico para login
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // máximo 5 tentativas de login por IP
  message: {
    success: false,
    message: "Muitas tentativas de login. Tente novamente em 15 minutos.",
  },
});

// Rotas de autenticação
router.post(
  "/login",
  loginLimiter,
  validation.validateLogin,
  authController.login
);
router.post("/register", validation.validateRegister, authController.register);
router.post("/logout", authController.logout);
router.post(
  "/forgot-password",
  validation.validateEmail,
  authController.forgotPassword
);
router.post(
  "/reset-password",
  validation.validateResetPassword,
  authController.resetPassword
);

module.exports = router;
