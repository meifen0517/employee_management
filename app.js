const express = require('express');
const app = express();

// ===== Middleware =====
app.use(express.json());                        // 解析 JSON body
app.use(express.urlencoded({ extended: true })); // 解析表單 body
app.use(express.static('public'));              // 靜態檔案

// ===== View Engine =====
app.set('view engine', 'ejs');
app.set('views', './views');

// ===== Routes =====
const employeeRouter = require('./routes/employees');
app.use('/employees', employeeRouter);

// 首頁導向員工列表
app.get('/', (req, res) => {
  res.redirect('/employees');
});

// ===== 啟動伺服器 =====
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
