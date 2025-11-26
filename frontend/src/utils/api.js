import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

// Task API
export const getTasks = async (filters = {}) => {
  const params = new URLSearchParams(filters).toString();
  const res = await axios.get(`${API_URL}/tasks${params ? `?${params}` : ''}`);
  return res.data;
};

export const getTask = async (id) => {
  const res = await axios.get(`${API_URL}/tasks/${id}`);
  return res.data;
};

export const createTask = async (taskData) => {
  const res = await axios.post(`${API_URL}/tasks`, taskData);
  return res.data;
};

export const updateTask = async (id, taskData) => {
  const res = await axios.put(`${API_URL}/tasks/${id}`, taskData);
  return res.data;
};

export const deleteTask = async (id) => {
  const res = await axios.delete(`${API_URL}/tasks/${id}`);
  return res.data;
};

export const getTaskStats = async () => {
  const res = await axios.get(`${API_URL}/tasks/stats/summary`);
  return res.data;
};