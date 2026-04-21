// src/pages/ExercisesPage.jsx
import { useNavigate } from 'react-router-dom'
import './ExercisesPage.css'

function ExercisesPage() {
  const navigate = useNavigate()

  const startQuiz = (level, topic) => {
    navigate(`/quiz?level=${level}&topic=${topic}`)
  }

  const topics = [
    { level: 'A1', name: '📚 Từ vựng cơ bản', desc: 'Học từ vựng hàng ngày' },
    { level: 'A2', name: '📖 Ngữ pháp cơ bản', desc: 'Cấu trúc câu đơn giản' },
    { level: 'B1', name: '📰 Đọc hiểu', desc: 'Đọc và hiểu đoạn văn' },
    { level: 'B2', name: '🎧 Nghe hiểu', desc: 'Luyện kỹ năng nghe' },
    { level: 'C1', name: '💬 Thành ngữ', desc: 'Thành ngữ thông dụng' },
    { level: 'B1', name: '🗣️ Giao tiếp', desc: 'Hội thoại hàng ngày' },
    { level: 'B2', name: '✍️ Viết luận', desc: 'Kỹ năng viết' },
    { level: 'C1', name: '🎯 Phát âm nâng cao', desc: 'Luyện phát âm chuẩn' }
  ]

  return (
    <div className="exercises-page">
      <div className="exercises-hero">
        <div className="container">
          <h1>Bài tập tiếng Anh</h1>
          <p>Chọn chủ đề phù hợp với bạn</p>
        </div>
      </div>

      <div className="container">
        <div className="topics-section">
          <h2>Chủ đề bài tập</h2>
          <div className="topics-grid">
            {topics.map((topic, index) => (
              <div 
                key={index} 
                className="topic-card"
                onClick={() => startQuiz(topic.level, topic.name)}
                style={{ cursor: 'pointer' }}
              >
                <h3>{topic.name}</h3>
                <p>{topic.desc}</p>
                <button className="topic-btn">Làm bài ngay</button>
              </div>
            ))}
          </div>
        </div>

        <div className="featured-quiz">
          <h2>Bài quiz đặc biệt</h2>
          <div className="featured-card">
            <div className="featured-info">
              <h3>🏆 Thử thách hàng tuần</h3>
              <p>Kiểm tra kiến thức tiếng Anh tổng hợp của bạn</p>
              <button 
                className="featured-btn"
                onClick={() => startQuiz('B2', 'Thử thách tổng hợp')}
              >
                Tham gia ngay
              </button>
            </div>
            <div className="featured-badge">🔥 Hot</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExercisesPage