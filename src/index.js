const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ==================== DANH SÁCH BÀI TẬP ====================
const questions = [
  {
    id: 1,
    subject: "Toán",
    question: "5 + 3 bằng bao nhiêu?",
    options: ["5", "7", "8", "9"],
    correctAnswer: 2
  },
  {
    id: 2,
    subject: "Thế giới xung quanh",
    question: "Con gì kêu quạc quạc?",
    options: ["Con gà", "Con vịt", "Con chó", "Con mèo"],
    correctAnswer: 1
  },
  {
    id: 3,
    subject: "Tiếng Việt",
    question: "Điền chữ còn thiếu: Học ...",
    options: ["a", "o", "u", "e"],
    correctAnswer: 1
  },
  {
    id: 4,
    subject: "Tiếng Anh",
    question: "What color is the sky?",
    options: ["Red", "Green", "Blue", "Yellow"],
    correctAnswer: 2
  },
  {
    id: 5,
    subject: "Toán",
    question: "10 - 4 bằng bao nhiêu?",
    options: ["5", "6", "7", "8"],
    correctAnswer: 1
  }
];

// ==================== API LẤY BÀI TẬP ====================
app.get('/api/questions', (req, res) => {
  res.json({
    success: true,
    data: questions
  });
});

// ==================== API KIỂM TRA ĐÁP ÁN ====================
app.post('/api/check-answer', (req, res) => {
  const { questionId, selectedIndex } = req.body;
  const question = questions.find(q => q.id === questionId);
  
  if (!question) {
    return res.json({ success: false, message: "Không tìm thấy câu hỏi!" });
  }
  
  const isCorrect = question.correctAnswer === selectedIndex;
  
  res.json({
    success: true,
    isCorrect: isCorrect,
    correctAnswer: question.correctAnswer,
    message: isCorrect 
      ? "🎉 Tuyệt vời! Đúng rồi!" 
      : "😕 Cố gắng nhé, đáp án đúng ở trên!"
  });
});

// ==================== TRANG CHỦ ====================
app.get('/', (req, res) => {
  res.json({ message: "✅ VioEdu Backend đang hoạt động!", version: "1.0" });
});

// ==================== KHỞI ĐỘNG MÁY CHỦ ====================
app.listen(PORT, () => {
  console.log(`✅ Máy chủ đang chạy trên cổng ${PORT}`);
});
