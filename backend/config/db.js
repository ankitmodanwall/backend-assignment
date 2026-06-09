const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  database: "backend_assignment",
  username: "root",
  password: "19009/",
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

module.exports = sequelize;