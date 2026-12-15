const express = require('express');
const fs = require('fs'); // Node.js 自带的文件读写工具
const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = './messages.json'; // 我们的“迷你数据库”文件

app.use(express.static('public'));
app.use(express.json());

// 从硬盘读取留言
function readMessages() {
  if (!fs.existsSync(DATA_FILE)) {
    return [{ name: '系统小助手', text: '欢迎来到你的第一块全栈留言板！' }];
  }
  const content = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(content);
}

// 把留言写进硬盘
function saveMessages(messages) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(messages, null, 2), 'utf-8');
}

// 接口 1（GET）：从硬盘读出所有留言返回给前端
app.get('/api/messages', (req, res) => {
  const messages = readMessages();
  res.json(messages);
});

// 接口 2（POST）：收到新留言，写进硬盘
app.post('/api/messages', (req, res) => {
  const { name, text } = req.body;
  if (!name || !text) {
    return res.status(400).json({ error: '名字和留言不能为空哦' });
  }
  const messages = readMessages();
  const newMsg = { name, text };
  messages.unshift(newMsg);
  saveMessages(messages); // 真正写进 messages.json！
  res.json(newMsg);
});

app.listen(PORT, () => {
  console.log(`服务器已启动：http://localhost:${PORT}`);
});