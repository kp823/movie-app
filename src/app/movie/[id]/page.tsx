"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getMovieDetail } from "@/lib/omdb";
import Image from "next/image";
import Badge from "@/components/Badge";

type Rating = { Source: string; Value: string };

type MovieDetail = {
  Title: string;
  Year: string;
  Runtime: string;
  Language: string;
  imdbRating: string;
  Plot: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Released: string;
  Country: string;
  Ratings?: Rating[];
  Poster: string;
  Response: "True" | "False";
};

export default function MovieDetailPage() {
  const params = useParams();
  const imdbID = params.id as string;

  const { data: movie, isLoading } = useQuery<MovieDetail>({
    queryKey: ["movie", imdbID],
    queryFn: () => getMovieDetail(imdbID),
    enabled: !!imdbID,
  });

  if (isLoading) return <p className="text-center p-6">Loading...</p>;
  if (!movie || movie.Response === "False")
    return <p className="text-center p-6">Movie not found</p>;

  const poster = movie.Poster !== "N/A" ? movie.Poster : "/no-image.png";

  return (
    <div className="p-6 max-w-5xl mx-auto text-white">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row gap-6 mb-10">
        <div className="relative w-full md:w-1/3 aspect-[2/3]">
          <Image
            src={poster}
            alt={movie.Title}
            fill
            className="rounded-lg shadow-lg object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-3 text-black">{movie.Title}</h1>
          <p className="text-gray-400 mb-2">
            {movie.Year} • {movie.Runtime} • {movie.Language}
          </p>
          <p className="text-yellow-500 text-lg font-semibold mb-4">
            ⭐ {movie.imdbRating}
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">{movie.Plot}</p>

          {/* Genres as Badges */}
          <div className="flex flex-wrap gap-2 mt-2">
            {movie.Genre?.split(", ").map((g) => (
              <Badge key={g} text={g} color="blue" />
            ))}
          </div>

          <div className="mt-4 text-sm text-gray-400 space-y-1">
            <p>
              <span className="font-medium text-gray-300">Director:</span>{" "}
              {movie.Director}
            </p>
            <p>
              <span className="font-medium text-gray-300">Writer:</span>{" "}
              {movie.Writer}
            </p>
            <p>
              <span className="font-medium text-gray-300">Actors:</span>{" "}
              {movie.Actors}
            </p>
            <p>
              <span className="font-medium text-gray-300">Released:</span>{" "}
              {movie.Released}
            </p>
            <p>
              <span className="font-medium text-gray-300">Country:</span>{" "}
              {movie.Country}
            </p>
          </div>
        </div>
      </div>

      {/* Ratings */}
      {movie.Ratings && movie.Ratings.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4">Ratings</h2>
          <div className="flex flex-wrap gap-4">
            {movie.Ratings.map((r, idx) => (
              <div
                key={idx}
                className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg shadow-sm"
              >
                <p className="text-sm text-gray-400">{r.Source}</p>
                <p className="text-lg font-semibold text-white">{r.Value}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
