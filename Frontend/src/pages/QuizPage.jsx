// src/pages/QuizPage.jsx
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { saveQuizResult } from '../services/api';

function QuizPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  
  const queryParams = new URLSearchParams(location.search);
  const level = queryParams.get('level') || 'A1';
  const topic = queryParams.get('topic') || 'Từ vựng';

  // CÂU HỎI MẪU - CÓ SẴN TRONG CODE, KHÔNG CẦN TẠO TRÊN SWAGGER
  const getQuestionsByLevel = (levelParam) => {
    const allQuestions = {
      A1: [
        {
          id: 1,
          questionText: "What is the meaning of 'Apple'?",
          optionA: "Quả cam",
          optionB: "Quả táo",
          optionC: "Quả chuối",
          optionD: "Quả nho",
          correctAnswer: "B"
        },
        {
          id: 2,
          questionText: "How do you say 'Con chó' in English?",
          optionA: "Cat",
          optionB: "Dog",
          optionC: "Bird",
          optionD: "Fish",
          correctAnswer: "B"
        },
        {
          id: 3,
          questionText: "What is 'Xin chào' in English?",
          optionA: "Goodbye",
          optionB: "Hello",
          optionC: "Thank you",
          optionD: "Sorry",
          correctAnswer: "B"
        },
        {
          id: 4,
          questionText: "What color is the sky on a clear day?",
          optionA: "Red",
          optionB: "Green",
          optionC: "Blue",
          optionD: "Yellow",
          correctAnswer: "C"
        },
        {
          id: 5,
          questionText: "Which animal says 'Meow'?",
          optionA: "Dog",
          optionB: "Cat",
          optionC: "Cow",
          optionD: "Duck",
          correctAnswer: "B"
        }
      ],
      A2: [
        {
          id: 1,
          questionText: "_____ you like coffee?",
          optionA: "Does",
          optionB: "Do",
          optionC: "Is",
          optionD: "Are",
          correctAnswer: "B"
        },
        {
          id: 2,
          questionText: "She _____ to school every day.",
          optionA: "go",
          optionB: "goes",
          optionC: "going",
          optionD: "went",
          correctAnswer: "B"
        },
        {
          id: 3,
          questionText: "They _____ playing football now.",
          optionA: "is",
          optionB: "am",
          optionC: "are",
          optionD: "be",
          correctAnswer: "C"
        },
        {
          id: 4,
          questionText: "I _____ a student two years ago.",
          optionA: "am",
          optionB: "is",
          optionC: "were",
          optionD: "was",
          correctAnswer: "D"
        },
        {
          id: 5,
          questionText: "Let's go to the cinema, _____?",
          optionA: "shall we",
          optionB: "will we",
          optionC: "do we",
          optionD: "are we",
          correctAnswer: "A"
        }
      ],
      B1: [
        {
          id: 1,
          questionText: "What is the synonym of 'Happy'?",
          optionA: "Sad",
          optionB: "Angry",
          optionC: "Joyful",
          optionD: "Tired",
          correctAnswer: "C"
        },
        {
          id: 2,
          questionText: "If I _____ you, I would study harder.",
          optionA: "am",
          optionB: "was",
          optionC: "were",
          optionD: "is",
          correctAnswer: "C"
        },
        {
          id: 3,
          questionText: "She advised me _____ late.",
          optionA: "not be",
          optionB: "not to be",
          optionC: "to not be",
          optionD: "be not",
          correctAnswer: "B"
        },
        {
          id: 4,
          questionText: "By the time we arrived, the movie _____.",
          optionA: "started",
          optionB: "has started",
          optionC: "had started",
          optionD: "was starting",
          correctAnswer: "C"
        },
        {
          id: 5,
          questionText: "He is _____ to lift that heavy box.",
          optionA: "too weak",
          optionB: "weak too",
          optionC: "so weak",
          optionD: "very weak",
          correctAnswer: "A"
        }
      ],
      B2: [
        {
          id: 1,
          questionText: "What does 'Nevertheless' mean?",
          optionA: "Therefore",
          optionB: "However",
          optionC: "Because",
          optionD: "Also",
          correctAnswer: "B"
        },
        {
          id: 2,
          questionText: "By next year, I _____ here for 5 years.",
          optionA: "will work",
          optionB: "will have worked",
          optionC: "have worked",
          optionD: "worked",
          correctAnswer: "B"
        },
        {
          id: 3,
          questionText: "The manager insisted that the report _____ by Friday.",
          optionA: "be finished",
          optionB: "is finished",
          optionC: "was finished",
          optionD: "finished",
          correctAnswer: "A"
        },
        {
          id: 4,
          questionText: "She is _____ responsible for the project.",
          optionA: "primary",
          optionB: "primarily",
          optionC: "primal",
          optionD: "prime",
          correctAnswer: "B"
        },
        {
          id: 5,
          questionText: "The concert was _____ due to bad weather.",
          optionA: "called off",
          optionB: "put off",
          optionC: "taken off",
          optionD: "gone off",
          correctAnswer: "A"
        }
      ],
      C1: [
        {
          id: 1,
          questionText: "What does 'Break the ice' mean?",
          optionA: "To break something",
          optionB: "To start a conversation",
          optionC: "To end a relationship",
          optionD: "To get angry",
          correctAnswer: "B"
        },
        {
          id: 2,
          questionText: "What is the meaning of 'Ubiquitous'?",
          optionA: "Rare",
          optionB: "Everywhere",
          optionC: "Expensive",
          optionD: "Beautiful",
          correctAnswer: "B"
        },
        {
          id: 3,
          questionText: "Her argument was _____, so everyone agreed.",
          optionA: "implausible",
          optionB: "inconclusive",
          optionC: "compelling",
          optionD: "ambiguous",
          correctAnswer: "C"
        },
        {
          id: 4,
          questionText: "The CEO is known for his _____ management style.",
          optionA: "autocratic",
          optionB: "democratic",
          optionC: "laissez-faire",
          optionD: "bureaucratic",
          correctAnswer: "A"
        },
        {
          id: 5,
          questionText: "The company's profits have _____ over the past year.",
          optionA: "plummeted",
          optionB: "soared",
          optionC: "stagnated",
          optionD: "fluctuated",
          correctAnswer: "A"
        }
      ]
    };
    
    return allQuestions[levelParam] || allQuestions.A1;
  };

  const questions = getQuestionsByLevel(level);
  const [answersState, setAnswersState] = useState(new Array(questions.length).fill(null));

  const handleAnswer = (selectedIndex) => {
    setSelectedOption(selectedIndex);
    const newAnswers = [...answersState];
    newAnswers[currentQuestion] = selectedIndex;
    setAnswersState(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(answersState[currentQuestion + 1]);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answersState[currentQuestion - 1]);
    }
  };

  const handleSubmit = async () => {
    let correctCount = 0;
    answersState.forEach((answer, index) => {
      if (answer !== null && questions[index].correctAnswer === String.fromCharCode(65 + answer)) {
        correctCount++;
      }
    });
    
    const percentage = Math.round((correctCount / questions.length) * 100);
    setScore(percentage);
    
    const result = {
      level: level === 'A1' ? 'A1 - Beginner' : 
             level === 'A2' ? 'A2 - Elementary' :
             level === 'B1' ? 'B1 - Intermediate' :
             level === 'B2' ? 'B2 - Upper Intermediate' : 'C1 - Advanced',
      topic: topic,
      score: percentage,
      total: 100,
      timeSpent: 0,
      userId: 'user001'
    };
    
    setSubmitting(true);
    
    try {
      await saveQuizResult(result);
      setShowResult(true);
    } catch (error) {
      console.error('Lỗi lưu kết quả:', error);
      alert('Lưu kết quả thất bại! Nhưng bạn vẫn xem được điểm.');
      setShowResult(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackToExercises = () => {
    navigate('/exercises');
  };

  const handleViewHistory = () => {
    navigate('/history');
  };

  if (showResult) {
    return (
      <div style={{ padding: '60px 20px', minHeight: '100vh', background: '#f5f5f5' }}>
        <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ background: 'white', borderRadius: '16px', padding: '40px', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>
              {score >= 80 ? '🎉' : score >= 60 ? '👍' : '📚'}
            </div>
            <h1 style={{ color: '#1e40af', marginBottom: '20px' }}>Kết quả bài thi</h1>
            <div style={{ fontSize: '48px', fontWeight: 'bold', color: score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444', marginBottom: '20px' }}>
              {score}/100
            </div>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>
              Bạn đã trả lời đúng {Math.round((score / 100) * questions.length)}/{questions.length} câu
            </p>
            <p style={{ color: '#666', marginBottom: '30px' }}>
              Cấp độ: {level} | Chủ đề: {topic}
            </p>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
              <button 
                onClick={handleBackToExercises}
                style={{ padding: '12px 24px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
              >
                Làm bài khác
              </button>
              <button 
                onClick={handleViewHistory}
                style={{ padding: '12px 24px', background: '#1e40af', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
              >
                Xem lịch sử
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const currentAnswer = answersState[currentQuestion];

  return (
    <div style={{ padding: '40px 20px', minHeight: '100vh', background: '#f5f5f5' }}>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ background: 'white', borderRadius: '12px', padding: '20px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <span style={{ background: '#1e40af', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '14px' }}>{level}</span>
              <span style={{ marginLeft: '10px', color: '#666' }}>{topic}</span>
            </div>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e40af' }}>
              Câu {currentQuestion + 1}/{questions.length}
            </div>
          </div>
          <div style={{ marginTop: '15px', background: '#e0e7ff', borderRadius: '8px', height: '8px' }}>
            <div style={{ background: '#1e40af', borderRadius: '8px', height: '8px', width: `${((currentQuestion + 1) / questions.length) * 100}%` }}></div>
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', padding: '30px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '20px', marginBottom: '30px', lineHeight: '1.5' }}>{currentQ.questionText}</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {['A', 'B', 'C', 'D'].map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                style={{
                  padding: '15px 20px',
                  background: currentAnswer === idx ? '#1e40af' : '#f8f9fa',
                  color: currentAnswer === idx ? 'white' : '#333',
                  border: currentAnswer === idx ? '2px solid #1e40af' : '1px solid #dee2e6',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '16px'
                }}
              >
                <strong style={{ marginRight: '10px' }}>{opt}.</strong> {currentQ[`option${opt}`]}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '15px' }}>
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            style={{
              padding: '12px 24px',
              background: currentQuestion === 0 ? '#ccc' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: currentQuestion === 0 ? 'not-allowed' : 'pointer',
              fontSize: '16px'
            }}
          >
            ← Câu trước
          </button>
          
          {currentQuestion + 1 < questions.length ? (
            <button
              onClick={handleNext}
              style={{
                padding: '12px 24px',
                background: '#1e40af',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              Câu tiếp theo →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              style={{
                padding: '12px 24px',
                background: submitting ? '#ccc' : '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: submitting ? 'not-allowed' : 'pointer',
                fontSize: '16px'
              }}
            >
              {submitting ? 'Đang lưu...' : '📝 NỘP BÀI'}
            </button>
          )}
        </div>

        <div style={{ marginTop: '30px', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
          {answersState.map((ans, idx) => (
            <div
              key={idx}
              onClick={() => {
                setCurrentQuestion(idx);
                setSelectedOption(answersState[idx]);
              }}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: ans !== null ? '#10b981' : '#dee2e6',
                color: ans !== null ? 'white' : '#666',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              {idx + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QuizPage;