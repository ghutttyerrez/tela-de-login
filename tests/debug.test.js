const AuthService = require("../backend/src/services/authService");
const User = require("../backend/src/models/User");
const TestDatabase = require("./helpers/testDatabase");

describe("Debug Reset Password", () => {
  let testDb;
  let db;

  beforeAll(async () => {
    testDb = new TestDatabase();
    db = await testDb.initialize();
    User.setDatabase(db);
  });

  afterAll(async () => {
    await testDb.cleanup();
  });

  beforeEach(async () => {
    await testDb.reset();
  });

  test("debug reset password flow", async () => {
    // 1. Buscar usuário inicial
    const user1 = await User.findByEmail("admin@net7.com");
    console.log("1. Usuário inicial:", {
      id: user1.id,
      email: user1.email,
      reset_token: user1.reset_token,
      reset_token_expires: user1.reset_token_expires,
    });

    // 2. Gerar token de forgot password
    const forgotResult = await AuthService.forgotPassword("admin@net7.com");
    console.log("2. Forgot password result:", forgotResult);

    // 3. Buscar usuário após forgot password
    const user2 = await User.findByEmail("admin@net7.com");
    console.log("3. Usuário após forgot:", {
      id: user2.id,
      email: user2.email,
      reset_token: user2.reset_token,
      reset_token_expires: user2.reset_token_expires,
    });

    // 4. Tentar buscar por token diretamente
    const userByToken = await User.findByResetToken(user2.reset_token);
    console.log(
      "4. Usuário encontrado por token:",
      userByToken ? "SIM" : "NÃO"
    );

    // 5. Verificar dados de reset
    const resetData = {
      token: user2.reset_token,
      newPassword: "NovaSenha123",
    };
    console.log("5. Reset data:", resetData);

    // 6. Executar reset
    const result = await AuthService.resetPassword(resetData);
    console.log("6. Reset result:", result);

    expect(result.success).toBe(true);
  });
});
