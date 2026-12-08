const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 10000;

// Cho phép trang web gọi đến máy chủ
app.use(cors());
app.use(express.json());

// Danh sách bài tập mẫu
const questions = [
  {
    id: 1,
    question: "5 + 3 = ?",
    options: ["5", "7", "8", "9"],
    correctAnswer: 2,
    subject: "Toán học"
  },
  {
    id: 2,
    question: "Con gì kêu 'Quạc quạc quạc'?",
    options: ["🐶 Chó", "🐱 Mèo", "🦖 Khủng long", "🦆 Vịt"],
    correctAnswer: 3,
    subject: "Thế giới xung quanh"
  },
  {
    id: 3,
    question: "Điền chữ còn thiếu: H_c học",
    options: ["a", "o", "u", "e"],
    correctAnswer: 1,
    subject: "Tiếng Việt"
  },
  {
    id: 4,
    question: "What color is the sky?",
    options: ["🔴 Red", "🟢 Green", "🔵 Blue", "🟡 Yellow"],
    correctAnswer: 2,
    subject: "Tiếng Anh"
  }
];

// API lấy danh sách bài tập
app.get('/api/questions', (req, res) => {
  res.json({ success: true, data: questions });
});

// API kiểm tra đáp án
app.post('/api/check-answer', (req, res) => {
  const { questionId, selectedIndex } = req.body;
  const question = questions.find(q => q.id === questionId);
  
  if (!question) {
    return res.json({ success: false, message: "Không tìm thấy câu hỏi!" });
  }
  
  const isCorrect = question.correctAnswer === selectedIndex;
  
  res.json({
    success: true,
    isCorrect,
    correctAnswer: question.correctAnswer,
    message: isCorrect ? "🎉 Tuyệt vời! Đúng rồi!" : "😅 Cố gắng nhé, đáp án đúng ở trên!",
    nextQuestionUrl: question.id < questions.length ? `#question-${question.id + 1}` : null
  });
});

app.get('/', (req, res) => {
  res.json({ message: '✅ VioEdu Backend đang kết nối!', version: '1.1' });
});

app.listen(PORT, () => {
  console.log(`🚀 Máy chủ chạy tại cổng ${PORT}`);
});
