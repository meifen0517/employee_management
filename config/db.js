const mysql = require('mysql2');

// 建立資料庫連線
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // XAMPP 預設帳號
  password: '',       // XAMPP 預設無密碼
  database: 'employee_db'
});

// 測試連線
db.connect((err) => {
  if (err) {
    console.error('資料庫連線失敗:', err.message);
    return;
  }
  console.log('資料庫連線成功！');
});

module.exports = db;