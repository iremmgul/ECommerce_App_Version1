//It creates a connection to a PostgreSQL database using Sequelize ORM

const { Sequelize } = require("sequelize"); // include sequelize
require("dotenv").config();

//create an instance of Sequelize class 
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "postgres",
  }
);

module.exports = sequelize; //export sequelize for outside usage
