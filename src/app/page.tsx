// src/app/page.tsx
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllMovies, searchMovies, getMoviesByGenre } from "@/lib/rapidapi";
import Link from "next/link";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["movies", query, genre, page],
    queryFn: () => {
      if (query) return searchMovies(query, page);
      if (genre) return getMoviesByGenre(genre, page);
      return getAllMovies(page);
    },
  });

  const movies = data?.movies || [];
  const totalMovies = data?.movie_count || 0;
  const totalPages = Math.ceil(totalMovies / (data?.limit || 20));

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">🎬 Movie Explorer</h1>

      {/* Search */}
      <div className="flex gap-2 mb-6 justify-center">
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className="border p-2 rounded w-64"
          placeholder="Search movies..."
        />
      </div>

      {/* Genre Buttons */}
      <div className="flex flex-wrap gap-3 mb-6 justify-center">
        {["Action", "Comedy", "Drama", "Horror", "Sci-Fi"].map((g) => (
          <button
            key={g}
            onClick={() => {
              setGenre(g);
              setQuery("");
              setPage(1);
            }}
            className={`px-4 py-2 rounded-full border ${
              genre === g ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Movie Grid */}
      {isLoading && <p className="text-center">Loading...</p>}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie: any) => (
          <Link key={movie.id} href={`/movie/${movie.id}`}>
            <div className="bg-white shadow rounded hover:scale-105 transition cursor-pointer">
              <img
                src={`https://images.weserv.nl/?url=${encodeURIComponent(
                  movie.medium_cover_image.replace("https://", "")
                )}` ?? "/no-image.png"}
                alt={movie.title}
                className="w-full h-72 object-cover rounded-t"
              />
              <div className="p-3 text-center">
                <h2 className="font-semibold truncate">{movie.title}</h2>
                <p className="text-sm text-gray-500">{movie.year}</p>
                <p className="text-xs text-yellow-600">⭐ {movie.rating}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="font-medium">Page {page} of {totalPages}</span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
