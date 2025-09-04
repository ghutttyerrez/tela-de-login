const path = require("path");

// Configurar variáveis de ambiente para testes
// Configurar environment para testes
process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test-secret-key-for-testing";
process.env.JWT_EXPIRES_IN = "1h";

// Configurar timeout para testes
jest.setTimeout(30000);

// Mock de console.log para reduzir ruído nos testes
global.console = {
  ...console,
  log: jest.fn(),
  error: jest.fn(),
  warn: jest.fn(),
  info: jest.fn(),
};

// Mock console.log em testes para evitar spam
global.console = {
  ...console,
  log: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: console.error, // Manter errors visíveis
};

// Timeout global para testes assíncronos
jest.setTimeout(10000);
