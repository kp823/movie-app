import axios from "axios";


const API_KEY = 'ae13a1f5';
const BASE_URL = "https://www.omdbapi.com/";


export async function searchMovies(query: string, page: number = 1) {
    const res = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        s: query,
        page,
      },
    });
    return res.data;
}
  
export async function getMovieDetail(imdbID: string) {
    const res = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        i: imdbID,
        plot: "full",
      },
    });
    return res.data;
}