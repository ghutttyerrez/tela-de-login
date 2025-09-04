const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("../models/User");
const { AppError } = require("../utils/errors");

class AuthService {
  static async login({ email, password }) {
    try {
      // Buscar usuário no banco
      const user = await User.findByEmail(email);
      if (!user) {
        return {
          success: false,
          message: "Credenciais inválidas",
        };
      }

      // Verificar senha
      const isPasswordValid = await user.verifyPassword(password);
      if (!isPasswordValid) {
        return {
          success: false,
          message: "Credenciais inválidas",
        };
      }

      // Gerar token
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        process.env.JWT_SECRET || "secret-test",
        { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
      );

      return {
        success: true,
        token,
        user: user.toJSON(),
      };
    } catch (error) {
      throw error;
    }
  }

  static async register(userData) {
    try {
      const { email, password, full_name } = userData;

      // Verificar se usuário já existe
      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        return {
          success: false,
          message: "Email já está em uso",
        };
      }

      // Criar usuário
      const userId = await User.create({ email, password, full_name });
      const user = await User.findById(userId);

      return {
        success: true,
        user: user.toJSON(),
      };
    } catch (error) {
      throw error;
    }
  }

  static async forgotPassword(email) {
    try {
      const user = await User.findByEmail(email);

      // Por segurança, sempre retornar sucesso
      if (!user) {
        return {
          success: true,
          message: "Token de recuperação enviado",
        };
      }

      // Gerar token de reset
      const resetToken = crypto.randomBytes(32).toString("hex");
      const resetTokenExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutos

      // Salvar token no banco
      await user.updateResetToken(resetToken, resetTokenExpires);

      // Aqui você implementaria o envio de email
      console.log(
        `🔗 Link de recuperação para ${email}: http://localhost:3000/reset-password?token=${resetToken}`
      );

      return {
        success: true,
        message: "Token de recuperação enviado",
        resetToken, // Remover em produção
      };
    } catch (error) {
      throw error;
    }
  }

  static async resetPassword({ token, newPassword }) {
    try {
      // Buscar usuário pelo token
      const user = await User.findByResetToken(token);

      if (!user) {
        return {
          success: false,
          message: "Token inválido ou expirado",
        };
      }

      // Atualizar senha
      await user.updatePassword(newPassword);

      // Limpar token de reset
      await user.clearResetToken();

      return {
        success: true,
        message: "Senha alterada com sucesso",
      };
    } catch (error) {
      return {
        success: false,
        message: "Erro interno: " + error.message,
      };
    }
  }
}

module.exports = AuthService;
