const User = require("../../backend/src/models/User");
const TestDatabase = require("../helpers/testDatabase");

describe("User Model", () => {
  let testDb;
  let db;

  beforeAll(async () => {
    testDb = new TestDatabase();
    db = await testDb.initialize();

    // Configurar o User model para usar nosso banco de testes
    User.setDatabase(db);
  });

  afterAll(async () => {
    await testDb.cleanup();
  });

  beforeEach(async () => {
    await testDb.reset();
  });

  describe("findByEmail", () => {
    test("deve retornar usuário quando email existe", async () => {
      const user = await User.findByEmail("admin@net7.com");

      expect(user).toBeDefined();
      expect(user.email).toBe("admin@net7.com");
      expect(user.password).toBeDefined();
    });

    test("deve retornar null quando email não existe", async () => {
      const user = await User.findByEmail("naoexiste@test.com");

      expect(user).toBeNull();
    });

    test("deve lançar erro para email inválido", async () => {
      await expect(User.findByEmail("email-invalido")).rejects.toThrow();
    });
  });

  describe("create", () => {
    test("deve criar novo usuário com dados válidos", async () => {
      const userData = {
        email: "novo@test.com",
        password: "hashedPassword123",
        full_name: "Novo Usuário",
      };

      const userId = await User.create(userData);
      expect(userId).toBeDefined();
      expect(typeof userId).toBe("number");

      // Verificar se foi criado
      const user = await User.findByEmail("novo@test.com");
      expect(user).toBeDefined();
      expect(user.full_name).toBe("Novo Usuário");
    });

    test("deve lançar erro para email duplicado", async () => {
      const userData = {
        email: "admin@net7.com", // Email que já existe
        password: "hashedPassword123",
        full_name: "Teste",
      };

      await expect(User.create(userData)).rejects.toThrow();
    });

    test("deve lançar erro para dados obrigatórios faltando", async () => {
      const userData = {
        password: "hashedPassword123",
        // email faltando
      };

      await expect(User.create(userData)).rejects.toThrow();
    });
  });

  describe("findById", () => {
    test("deve retornar usuário quando ID existe", async () => {
      // Criar usuário primeiro
      const userData = {
        email: "teste@id.com",
        password: "hashedPassword123",
        full_name: "Teste ID",
      };

      const userId = await User.create(userData);
      const user = await User.findById(userId);

      expect(user).toBeDefined();
      expect(user.id).toBe(userId);
      expect(user.email).toBe("teste@id.com");
    });

    test("deve retornar null quando ID não existe", async () => {
      const user = await User.findById(99999);
      expect(user).toBeNull();
    });
  });

  describe("update", () => {
    test("deve atualizar dados do usuário", async () => {
      const user = await User.findByEmail("admin@net7.com");

      const updateData = {
        full_name: "Admin Atualizado",
        email_verified: true,
      };

      const updated = await User.update(user.id, updateData);
      expect(updated).toBe(true);

      // Verificar se foi atualizado
      const updatedUser = await User.findById(user.id);
      expect(updatedUser.full_name).toBe("Admin Atualizado");
      expect(updatedUser.email_verified).toBe(1); // SQLite retorna 1 para true
    });

    test("deve retornar false para ID inexistente", async () => {
      const updated = await User.update(99999, { full_name: "Teste" });
      expect(updated).toBe(false);
    });
  });
});
