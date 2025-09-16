import axios from "axios"
import type { Movie } from "../types/movie"

interface MovieResponse {
  results: Movie[],
  total_pages: number
}

const API_KEY = import.meta.env.VITE_TMDB_TOKEN;

export const fetchMovies = async (movie: string, page: number): Promise<MovieResponse> => {
    const response = await axios.get<MovieResponse>(
    `https://api.themoviedb.org/3/search/movie`, {
  params: {
        query: `${movie}`,
        page
  },
    headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`,
  }
}
  );
  
  return response.data;
}
