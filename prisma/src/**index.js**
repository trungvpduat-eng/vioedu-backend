import express from 'express';
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: '✅ VioEdu Backend đang chạy!', version: '4.2' });
});

app.listen(PORT, () => {
  console.log(`🚀 Chạy tại cổng ${PORT}`);
});
