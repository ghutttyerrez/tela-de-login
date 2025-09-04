const db = require("../backend/src/config/database");

async function initializeDatabase() {
  try {
    console.log("🔄 Inicializando banco de dados...");

    // Executar migrations
    await db.migrate.latest();
    console.log("✅ Migrations executadas com sucesso");

    // Executar seeds
    await db.seed.run();
    console.log("✅ Seeds executados com sucesso");

    console.log("🎉 Banco de dados inicializado!");
  } catch (error) {
    console.error("❌ Erro ao inicializar banco:", error);
  } finally {
    await db.destroy();
  }
}

// Executar se chamado diretamente
if (require.main === module) {
  initializeDatabase();
}

module.exports = initializeDatabase;
