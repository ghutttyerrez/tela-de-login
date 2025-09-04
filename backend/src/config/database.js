const knex = require("knex");
const path = require("path");

const config = {
  client: "sqlite3",
  connection: {
    filename: path.join(__dirname, "../../../database/database.sqlite"),
  },
  useNullAsDefault: true,
  migrations: {
    directory: path.join(__dirname, "../../../database/migrations"),
  },
  seeds: {
    directory: path.join(__dirname, "../../../database/seeds"),
  },
};

const db = knex(config);

module.exports = db;
