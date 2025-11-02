export const fetchMovies = async () => {
  const response = await fetch('https://api.tvmaze.com/shows');
  const data = await response.json(); // ✅ parse JSON
  return data; // this is the array of movies
};

export const fetchMovieById = async (id) => {
  const response = await fetch(`https://api.tvmaze.com/shows/${id}`);
  const data = await response.json(); // ✅ parse JSON
  return data; // this is a single movie object
};
