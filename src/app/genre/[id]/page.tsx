'use client'

import React from "react";
import { getMoviesByGenre, getGenres } from "@/lib/rapidapi";
import MovieCard from "@/components/MovieCard";

type Props = { params: { id: string } };

type Genre = { id: string; name: string };
type Movie = {
  id: string;
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
};

type MoviesData = { results: Movie[] };

export default async function GenrePage({ params }: Props) {
  const genreId = params.id;

  const [moviesData, genres] = await Promise.all([
    getMoviesByGenre(genreId) as Promise<MoviesData>,
    getGenres() as Promise<Genre[]>,
  ]);

  const genre = genres?.find((g) => g.id === genreId);
  const movies = moviesData?.results || [];

  return (
    <section className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-white">
        🎬 Genre: {genre?.name || "Unknown"}
      </h1>

      {movies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {movies.map((m) => (
            <MovieCard key={m.id || m.imdbID} movie={m} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400">No movies found for this genre.</p>
      )}
    </section>
  );
}
