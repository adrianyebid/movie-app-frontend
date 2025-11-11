import api from './axios';

export const addMovieToFavorites = async (title) => {
  const res = await api.post('/api/v1/movies', { title });
  return res.data;
};

export const getMyMovies = async () => {
  const res = await api.get('/api/v1/movies');
  return res.data;
};

export const updateMovie = async (id, updateData) => {
  const res = await api.put(`/api/v1/movies/${id}`, updateData);
  return res.data;
};

export const deleteMovie = async (id) => {
  await api.delete(`/api/v1/movies/${id}`);
};