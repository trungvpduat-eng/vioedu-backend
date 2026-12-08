const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;

app.get('/', (req, res) => {
  res.json({ message: '✅ VioEdu Backend đang chạy!', version: '1.0' });
});

app.listen(PORT, () => {
  console.log(`✅ Chạy tại cổng ${PORT}`);
});
