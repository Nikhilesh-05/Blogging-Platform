// db.js
const mysql = require('mysql2');

const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'nikki@0710',  // enter your MySQL password
  database: 'bloggingplatform'  // from your MySQL Workbench
});

conn.connect(err => {
  if (err) throw err;
  console.log('✅ MySQL Connected');
});

module.exports = conn;