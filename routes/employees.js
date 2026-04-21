const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { logger, validateEmployee } = require('../middleware');

// 套用 logger middleware 到所有路由
router.use(logger);

// ===== GET /employees — 查詢所有員工（顯示前端頁面）=====
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM employees ORDER BY id DESC';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send('資料庫錯誤');
    res.render('index', { employees: results });
  });
});

// ===== GET /employees/api — 取得所有員工（JSON）=====
router.get('/api', (req, res) => {
  const sql = 'SELECT * FROM employees ORDER BY id DESC';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: '資料庫錯誤' });
    res.json(results);
  });
});

// ===== GET /employees/:id — 查詢單一員工 =====
router.get('/:id', (req, res) => {
  const sql = 'SELECT * FROM employees WHERE id = ?';
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: '資料庫錯誤' });
    if (results.length === 0) return res.status(404).json({ error: '找不到該員工' });
    res.json(results[0]);
  });
});

// ===== POST /employees — 新增員工 =====
router.post('/', validateEmployee, (req, res) => {
  const { name, position, mail } = req.body;
  const sql = 'INSERT INTO employees (name, position, mail) VALUES (?, ?, ?)';
  db.query(sql, [name, position, mail], (err, result) => {
    if (err) return res.status(500).json({ error: '新增失敗' });
    res.json({ message: '新增成功', id: result.insertId });
  });
});

// ===== PUT /employees/:id — 修改員工 =====
router.put('/:id', validateEmployee, (req, res) => {
  const { name, position, mail } = req.body;
  const sql = 'UPDATE employees SET name=?, position=?, mail=? WHERE id=?';
  db.query(sql, [name, position, mail, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: '修改失敗' });
    if (result.affectedRows === 0) return res.status(404).json({ error: '找不到該員工' });
    res.json({ message: '修改成功' });
  });
});

// ===== DELETE /employees/:id — 刪除員工 =====
router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM employees WHERE id = ?';
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: '刪除失敗' });
    if (result.affectedRows === 0) return res.status(404).json({ error: '找不到該員工' });
    res.json({ message: '刪除成功' });
  });
});

module.exports = router;