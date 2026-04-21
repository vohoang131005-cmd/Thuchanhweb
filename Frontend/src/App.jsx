// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ExercisesPage from './pages/ExercisesPage'
import HistoryPage from './pages/HistoryPage'
import QuizPage from './pages/QuizPage'  // Thêm dòng này
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about-us" element={<AboutPage />} />
          <Route path="exercises" element={<ExercisesPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="quiz" element={<QuizPage />} />  {/* Thêm dòng này */}
        </Route>
      </Routes>
    </Router>
  )
}

export default App