"use client";

import { useState } from "react";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { searchMovies } from "@/lib/omdb";
import MovieCard from "@/components/MovieCard";
import { GENRES } from "@/lib/genres";

type OMDbMovie = {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
};

type OMDbResponse = {
  Search?: OMDbMovie[];
  totalResults?: string;
  Response: "True" | "False";
  Error?: string;
};

export default function HomePage() {
  const [genre, setGenre] = useState(GENRES[0]?.name ?? "");
  const [page, setPage] = useState(1);

  const { data, isLoading, isError }: UseQueryResult<OMDbResponse, Error> = useQuery({
    queryKey: ["movies", genre, page],
    queryFn: () => searchMovies(genre, page),
    enabled: !!genre,
  });

  const movies = data?.Search ?? [];
  const totalResults = Number(data?.totalResults ?? 0);
  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="p-6">
      {/* Genre Badges */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {GENRES.map((g) => (
          <button
            key={g.id}
            onClick={() => {
              setGenre(g.name);
              setPage(1);
            }}
            className={`px-4 py-2 rounded-full cursor-pointer ${
              genre === g.name
                ? "bg-indigo-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {g.name}
          </button>
        ))}
      </div>

      {/* Loading / Error States */}
      {isLoading && <p className="text-center">Loading...</p>}
      {isError && <p className="text-center text-red-500">Error fetching movies.</p>}
      {!isLoading && data?.Response === "False" && (
        <p className="text-center text-gray-400">{data.Error ?? "No movies found."}</p>
      )}

      {/* Movie Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="font-medium text-black">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
