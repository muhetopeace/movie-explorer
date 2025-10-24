import axios from 'axios';

export const fetchMovies = async () => {
  const response = await axios.get('https://api.tvmaze.com/shows');
  return response.data;
};

export const fetchMovieById = async (id) => {
  const response = await axios.get(`https://api.tvmaze.com/shows/${id}`);
  return response.data;
};