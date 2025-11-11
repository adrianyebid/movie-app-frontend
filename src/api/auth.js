import api from './axios';

export const registerUser = async (data) => {
  const res = await api.post('/api/v1/auth/register', data);
  return res.data;
};

export const loginUser = async (data) => {
  const res = await api.post('/api/v1/auth/login', data);
  return res.data;
};