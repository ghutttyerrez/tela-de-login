const db = require("../config/database");
const bcrypt = require("bcryptjs");

class User {
  // Para permitir injeção de dependência nos testes
  static database = db;

  constructor(data) {
    Object.assign(this, data);
  }

  // Método para configurar database (usado nos testes)
  static setDatabase(database) {
    this.database = database;
  }

  // Getter para acessar o database atual
  static getDatabase() {
    return this.database;
  }

  // Buscar usuário por email
  static async findByEmail(email) {
    // Validação básica de email
    if (!email || typeof email !== "string" || !email.includes("@")) {
      throw new Error("Email inválido");
    }

    const user = await this.database("users")
      .where({ email: email.toLowerCase() })
      .first();

    return user ? new User(user) : null;
  }

  // Buscar usuário por ID
  static async findById(id) {
    const user = await this.database("users").where({ id }).first();

    return user ? new User(user) : null;
  }

  // Criar novo usuário
  static async create(userData) {
    const { email, password, name, full_name } = userData;

    // Se foi passado full_name, usar ele, senão usar name
    const userName = full_name || name;

    // Hash da senha se não estiver hasheada
    const hashedPassword = password.startsWith("$2")
      ? password // Já está hasheada
      : await bcrypt.hash(password, 12);

    const [id] = await this.database("users").insert({
      email: email.toLowerCase(),
      password: hashedPassword,
      full_name: userName,
      created_at: new Date(),
      updated_at: new Date(),
    });

    return id;
  }

  // Verificar senha
  async verifyPassword(password) {
    return bcrypt.compare(password, this.password);
  }

  // Atualizar token de reset
  async updateResetToken(token, expires) {
    await User.database("users").where({ id: this.id }).update({
      reset_token: token,
      reset_token_expires: expires,
      updated_at: new Date(),
    });
  }

  // Limpar token de reset
  async clearResetToken() {
    await User.database("users").where({ id: this.id }).update({
      reset_token: null,
      reset_token_expires: null,
      updated_at: new Date(),
    });
  }

  // Atualizar senha
  async updatePassword(newPassword) {
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    await User.database("users").where({ id: this.id }).update({
      password: hashedPassword,
      updated_at: new Date(),
    });
  }

  // Verificar email
  async verifyEmail() {
    await User.database("users").where({ id: this.id }).update({
      email_verified: true,
      updated_at: new Date(),
    });
  }

  // Buscar usuário por token de reset
  static async findByResetToken(token) {
    const user = await this.database("users")
      .where({ reset_token: token })
      .where("reset_token_expires", ">", new Date())
      .first();

    return user ? new User(user) : null;
  }

  // Atualizar dados do usuário
  static async update(id, updateData) {
    const affectedRows = await this.database("users")
      .where({ id })
      .update({
        ...updateData,
        updated_at: new Date(),
      });

    return affectedRows > 0;
  }

  // Converter para JSON (sem campos sensíveis)
  toJSON() {
    const {
      password,
      reset_token,
      reset_token_expires,
      ...userWithoutSensitiveData
    } = this;
    return userWithoutSensitiveData;
  }
}

module.exports = User;
