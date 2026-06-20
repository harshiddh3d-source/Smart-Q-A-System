const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Password@123",
  database: "smart_qa",
});

module.exports = pool;