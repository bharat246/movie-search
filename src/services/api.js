const API_KEY = process.env.REACT_APP_OMDB_KEY;

export const searchMovies = async (
  query,
  page = 1,
  type = ""
) => {
  try {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}&page=${page}&type=${type}`
    );

    return await res.json();
  } catch (error) {
    return {
      Response: "False",
      Error: "Network Error"
    };
  }
};

export const getMovieDetails = async (id) => {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
  );
  return res.json();
};
