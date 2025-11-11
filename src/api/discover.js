import api from './axios';

export async function getPopularMovies(genre) {
  const url = genre ? `/api/v1/discover/popular?genre=${genre}` : '/api/v1/discover/popular';
  const res = await api.get(url);
  return res.data;
}

export const getMovieDetails = async (title) => {
  const res = await api.get(`/api/v1/discover/details?title=${title}`);
  return res.data;
};