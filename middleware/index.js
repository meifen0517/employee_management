// ===== Middleware 1: 請求記錄 Logger =====
const logger = (req, res, next) => {
  const time = new Date().toLocaleString('zh-TW');
  console.log(`[${time}] ${req.method} ${req.url}`);
  next(); // 繼續往下執行
};

// ===== Middleware 2: 資料驗證 Validator =====
const validateEmployee = (req, res, next) => {
  const { name, position, mail } = req.body;

  if (!name || !position || !mail) {
    return res.status(400).json({ error: '姓名、職位、Email 為必填欄位' });
  }

  // 簡單的 Email 格式驗證
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(mail)) {
    return res.status(400).json({ error: 'Email 格式不正確' });
  }

  next();
};

module.exports = { logger, validateEmployee };
