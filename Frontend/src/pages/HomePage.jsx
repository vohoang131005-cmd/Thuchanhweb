// src/pages/HomePage.jsx
import { useNavigate } from 'react-router-dom'

function HomePage() {
  const navigate = useNavigate()

  const handleStartQuiz = () => {
    navigate('/exercises')
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <h2>Ôn Tập Trắc Nghiệm Tiếng Anh</h2>
          <p>Học từ vựng - Ngữ pháp - Kỹ năng nghe đọc</p>
          <button className="btn-start" onClick={handleStartQuiz}>
            BẮT ĐẦU ÔN TẬP
          </button>
        </div>
      </section>

      {/* Đã xóa phần cấp độ */}
    </>
  )
}

export default HomePage