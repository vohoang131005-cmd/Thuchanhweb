import axios from 'axios';

const API_BASE_URL = 'http://localhost:5241/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Quiz Results API
export const getQuizResults = () => api.get('/QuizResults');
export const saveQuizResult = (result) => api.post('/QuizResults', result);
export const deleteQuizResult = (id) => api.delete(`/QuizResults/${id}`);

// Questions API
export const getQuestions = () => api.get('/Questions');
export const getQuestionsByLevel = (level) => api.get(`/Questions/level/${level}`);
export const addQuestion = (question) => api.post('/Questions', question);

export default api;