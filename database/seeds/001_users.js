const bcrypt = require("bcryptjs");

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Limpar tabela existente
  await knex("users").del();

  // Inserir usuários de teste
  await knex("users").insert([
    {
      id: 1,
      email: "admin@net7.com",
      password: await bcrypt.hash("Admin123", 12),
      full_name: "Administrador",
      email_verified: true,
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      id: 2,
      email: "usuario@teste.com",
      password: await bcrypt.hash("Teste123", 12),
      full_name: "Usuário Teste",
      email_verified: true,
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      id: 3,
      email: "demo@exemplo.com",
      password: await bcrypt.hash("Demo123", 12),
      full_name: "Usuário Demo",
      email_verified: false,
      created_at: new Date(),
      updated_at: new Date(),
    },
  ]);
};
