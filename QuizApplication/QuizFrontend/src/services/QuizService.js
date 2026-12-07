import axios from "axios";

const API_URL = "http://localhost:8083/api/quizzes";

export const getAllQuizzes = () => {
  return axios.get(API_URL);
};

export const getQuizById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

export const addQuiz = (quiz) => {
  return axios.post(API_URL, quiz);
};

export const updateQuiz = (id, quiz) => {
  return axios.put(`${API_URL}/${id}`, quiz);
};

export const deleteQuiz = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
