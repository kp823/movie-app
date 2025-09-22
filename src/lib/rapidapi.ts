import axios from "axios";

const API_HOST = "movie-database-api1.p.rapidapi.com";
const API_KEY = '190d030479msh8e382a2a56f7664p12735fjsnfe7bd63b3bda';

const client = axios.create({
  baseURL: `https://${API_HOST}`,
  headers: {
    "X-RapidAPI-Key": API_KEY!,
    "X-RapidAPI-Host": API_HOST,
  },
});

export async function getGenres() {
  const res = await client.get("/list_movies.json?genres=all");
  return res.data;
}

// ✅ Get All Movies (paginated)
export async function getAllMovies(page: number = 1, limit: number = 20) {
    const res = await client.get(`/list_movies.json?page=${page}&limit=${limit}`);
    return res.data.data;
  }
  
  // ✅ Search
  export async function searchMovies(query: string, page: number = 1, limit: number = 20) {
    const res = await client.get(`/list_movies.json?query_term=${query}&page=${page}&limit=${limit}`);
    return res.data.data;
  }
  
  // ✅ Filter by Genre
  export async function getMoviesByGenre(genre: string, page: number = 1, limit: number = 20) {
    const res = await client.get(`/list_movies.json?genre=${genre}&page=${page}&limit=${limit}`);
    return res.data.data;
  }
  
  // ✅ Get Movie Details
  export async function getMovieDetail(id: number) {
    const res = await client.get(`/movie_details.json?movie_id=${id}&with_cast=true&with_images=true`);
    return res.data.data.movie;
  }