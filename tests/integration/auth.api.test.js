const request = require("supertest");
const app = require("../helpers/testApp");
const User = require("../../backend/src/models/User");
const TestDatabase = require("../helpers/testDatabase");

describe("API Integration Tests - Auth", () => {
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

  describe("POST /api/auth/login", () => {
    test("deve fazer login com credenciais válidas", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "admin@net7.com",
          password: "Admin123",
        })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.token).toBeDefined();
      expect(response.body.user).toBeDefined();
      expect(response.body.user.email).toBe("admin@net7.com");
      expect(response.body.user.password).toBeUndefined();

      // Verificar se o cookie foi definido
      expect(response.headers["set-cookie"]).toBeDefined();
    });

    test("deve falhar com credenciais inválidas", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "admin@net7.com",
          password: "SenhaErrada",
        })
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Credenciais inválidas");
      expect(response.body.token).toBeUndefined();
    });

    test("deve falhar com email inexistente", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "naoexiste@test.com",
          password: "Admin123",
        })
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Credenciais inválidas");
    });

    test("deve validar campos obrigatórios", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "admin@net7.com",
          // password faltando
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Senha é obrigatória");
    });

    test("deve validar formato de email", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "email-invalido",
          password: "Admin123",
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Email deve ter um formato válido");
    });
  });

  describe("POST /api/auth/register", () => {
    test("deve registrar novo usuário com dados válidos", async () => {
      const newUser = {
        email: "novo@test.com",
        password: "NovaSenh@123",
        full_name: "Novo Usuário",
      };

      const response = await request(app)
        .post("/api/auth/register")
        .send(newUser)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.user).toBeDefined();
      expect(response.body.user.email).toBe("novo@test.com");
      expect(response.body.user.full_name).toBe("Novo Usuário");
      expect(response.body.user.password).toBeUndefined();

      // Verificar se foi criado no banco
      const userInDb = await User.findByEmail("novo@test.com");
      expect(userInDb).toBeDefined();
    });

    test("deve falhar com email já existente", async () => {
      const existingUser = {
        email: "admin@net7.com", // Email que já existe
        password: "NovaSenh@123",
        full_name: "Teste",
      };

      const response = await request(app)
        .post("/api/auth/register")
        .send(existingUser)
        .expect(409);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Email já está em uso");
    });

    test("deve validar senha forte", async () => {
      const weakPasswordUser = {
        email: "teste@weak.com",
        password: "123",
        full_name: "Teste",
      };

      const response = await request(app)
        .post("/api/auth/register")
        .send(weakPasswordUser)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe(
        "Senha deve ter no mínimo 8 caracteres"
      );
    });

    test("deve validar campos obrigatórios", async () => {
      const incompleteUser = {
        email: "teste@incomplete.com",
        // password e full_name faltando
      };

      const response = await request(app)
        .post("/api/auth/register")
        .send(incompleteUser)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Senha é obrigatória");
    });
  });

  describe("POST /api/auth/forgot-password", () => {
    test("deve aceitar email válido", async () => {
      const response = await request(app)
        .post("/api/auth/forgot-password")
        .send({
          email: "admin@net7.com",
        })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe("Token de recuperação enviado");

      // Verificar se o token foi gerado no banco
      const user = await User.findByEmail("admin@net7.com");
      expect(user.reset_token).toBeDefined();
      expect(user.reset_token_expires).toBeDefined();
    });

    test("deve responder igual para email inexistente (segurança)", async () => {
      const response = await request(app)
        .post("/api/auth/forgot-password")
        .send({
          email: "naoexiste@test.com",
        })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe("Token de recuperação enviado");
    });

    test("deve validar formato de email", async () => {
      const response = await request(app)
        .post("/api/auth/forgot-password")
        .send({
          email: "email-invalido",
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Email deve ter um formato válido");
    });
  });

  describe("GET /health", () => {
    test("deve retornar status OK", async () => {
      const response = await request(app).get("/health").expect(200);

      expect(response.body.status).toBe("OK");
      expect(response.body.timestamp).toBeDefined();
    });
  });
});
