const knex = require("knex");
const path = require("path");

const testDbConfig = {
  client: "sqlite3",
  connection: {
    filename: ":memory:", // Banco em memória para testes
  },
  useNullAsDefault: true,
  migrations: {
    directory: path.join(__dirname, "../../database/migrations"),
  },
  seeds: {
    directory: path.join(__dirname, "../../database/seeds"),
  },
};

class TestDatabase {
  constructor() {
    this.db = null;
  }

  async initialize() {
    this.db = knex(testDbConfig);

    // Executar migrations
    await this.db.migrate.latest();

    // Executar seeds
    await this.db.seed.run();

    return this.db;
  }

  async cleanup() {
    if (this.db) {
      await this.db.destroy();
      this.db = null;
    }
  }

  async reset() {
    if (this.db) {
      // Limpar todas as tabelas
      await this.db("users").del();

      // Re-executar seeds
      await this.db.seed.run();
    }
  }

  getDb() {
    return this.db;
  }
}

module.exports = TestDatabase;
