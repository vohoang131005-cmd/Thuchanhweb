// src/pages/AboutPage.jsx
import "./AboutPage.css";

function AboutPage() {
  const features = [
    {
      icon: "📚",
      title: "Đa dạng chủ đề",
      desc: "Từ vựng, ngữ pháp, phát âm và kỹ năng nghe đọc",
    },
    {
      icon: "🎯",
      title: "5 cấp độ",
      desc: "Từ A1 đến C1 phù hợp với mọi trình độ",
    },
    {
      icon: "📊",
      title: "Theo dõi tiến độ",
      desc: "Lưu lại lịch sử học tập của bạn",
    },
    {
      icon: "🏆",
      title: "Thử thách hàng ngày",
      desc: "Các bài quiz mới mỗi ngày",
    },
  ];

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <h1>Về English Quiz</h1>
          <p>Nền tảng học tiếng Anh trực tuyến miễn phí</p>
        </div>
      </div>

      <div className="container">
        <div className="about-content">
          <div className="about-section">
            <h2>Sứ mệnh của chúng tôi</h2>
            <p>
              English Quiz được tạo ra với mục tiêu giúp mọi người học tiếng Anh
              một cách hiệu quả và thú vị thông qua các bài kiểm tra trắc
              nghiệm. Chúng tôi tin rằng việc học ngôn ngữ nên được tiếp cận một
              cách tự nhiên và không áp lực.
            </p>
          </div>

          <div className="about-section">
            <h2>Tính năng nổi bật</h2>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-section stats">
            <h2>Thành tích</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">10,000+</div>
                <div className="stat-label">Học viên</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Bài tập</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Chủ đề</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
