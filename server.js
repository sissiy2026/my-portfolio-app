const express = require('express');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.use(express.static('public'));
app.use(express.json());

// 接口 1（GET）：从云数据库读取所有留言
app.get('/api/messages', async (req, res) => {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// 接口 2（POST）：把新留言永久存进云数据库
app.post('/api/messages', async (req, res) => {
  const { name, text } = req.body;
  if (!name || !text) {
    return res.status(400).json({ error: '名字和留言不能为空哦' });
  }
  const { data, error } = await supabase
    .from('messages')
    .insert([{ name, text }])
    .select();

  if (error) return res.status(500).json({ error: error.message });
  res.json(data[0]);
});

app.listen(PORT, () => {
  console.log(`服务器已启动：http://localhost:${PORT}`);
});