// src/pages/HistoryPage.jsx
import { useState, useEffect } from 'react'
import { getQuizResults, deleteQuizResult } from '../services/api'

function HistoryPage() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    try {
      setLoading(true)
      const response = await getQuizResults()
      setHistory(response.data)
      setError(null)
    } catch (err) {
      console.error('Error loading history:', err)
      setError('Không thể tải dữ liệu. Vui lòng thử lại sau.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa kết quả này?')) {
      try {
        await deleteQuizResult(id)
        loadHistory()
      } catch (err) {
        console.error('Error deleting:', err)
        alert('Xóa thất bại!')
      }
    }
  }

  const getScoreColor = (score) => {
    if (score >= 90) return '#10b981'
    if (score >= 75) return '#3b82f6'
    if (score >= 60) return '#f59e0b'
    return '#ef4444'
  }

  if (loading) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2>Đang tải dữ liệu...</h2>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'red' }}>{error}</h2>
        <button onClick={loadHistory} style={{ marginTop: '20px', padding: '10px 20px' }}>
          Thử lại
        </button>
      </div>
    )
  }

  return (
    <div style={{ padding: '60px 20px' }}>
      <div className="container">
        <h1 style={{ 
          textAlign: 'center', 
          marginBottom: '40px',
          fontSize: '36px',
          fontWeight: 'bold',
          color: '#1e40af',
          textTransform: 'uppercase',
          letterSpacing: '2px'
        }}>
          📚 Lịch sử học tập
        </h1>
        
        {history.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <h3>Chưa có dữ liệu</h3>
            <p>Hãy làm bài kiểm tra đầu tiên của bạn!</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <thead>
                <tr style={{ background: '#1e40af', color: 'white' }}>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Ngày</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Cấp độ</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Chủ đề</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Điểm số</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item, index) => (
                  <tr 
                    key={item.id} 
                    style={{ 
                      borderBottom: '1px solid #e0e0e0',
                      background: index % 2 === 0 ? 'white' : '#f9f9f9'
                    }}
                  >
                    <td style={{ padding: '15px' }}>{new Date(item.date).toLocaleDateString('vi-VN')}</td>
                    <td style={{ padding: '15px' }}>
                      <span style={{ background: '#e0e7ff', color: '#1e40af', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                        {item.level}
                      </span>
                    </td>
                    <td style={{ padding: '15px' }}>{item.topic}</td>
                    <td style={{ padding: '15px' }}>
                      <span style={{ 
                        background: getScoreColor(item.score), 
                        color: 'white', 
                        padding: '4px 12px', 
                        borderRadius: '20px', 
                        fontSize: '12px', 
                        fontWeight: 'bold' 
                      }}>
                        {item.score}/{item.total}
                      </span>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        style={{
                          background: '#ef4444',
                          color: 'white',
                          border: 'none',
                          padding: '5px 12px',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default HistoryPage