const authService = require("../services/authService");
const { createResponse } = require("../utils/response");

class AuthController {
  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      const result = await authService.login({ email, password });

      if (!result.success) {
        return res.status(401).json(result);
      }

      // Set cookie seguro
      res.cookie("token", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias
      });

      res.json({
        success: true,
        message: "Login realizado com sucesso",
        token: result.token,
        user: result.user,
      });
    } catch (error) {
      next(error);
    }
  }

  async register(req, res, next) {
    try {
      const userData = req.body;
      const result = await authService.register(userData);

      if (!result.success) {
        return res.status(409).json(result);
      }

      res.status(201).json({
        success: true,
        message: "Usuário criado com sucesso",
        user: result.user,
      });
    } catch (error) {
      next(error);
    }
  }

  async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;
      const result = await authService.forgotPassword(email);

      res.json({
        success: result.success,
        message: result.message,
        ...(result.resetToken && { resetToken: result.resetToken }), // Remover em produção
      });
    } catch (error) {
      next(error);
    }
  }

  async resetPassword(req, res, next) {
    try {
      const { token, password } = req.body;
      const result = await authService.resetPassword(token, password);

      res.json(createResponse(true, result.message));
    } catch (error) {
      next(error);
    }
  }

  async logout(req, res) {
    res.clearCookie("token");
    res.json(createResponse(true, "Logout realizado com sucesso"));
  }
}

module.exports = new AuthController();
