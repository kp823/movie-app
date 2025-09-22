// src/app/movie/[id]/page.tsx
"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getMovieDetail } from "@/lib/rapidapi";
import Image from "next/image";

export default function MovieDetailPage() {
  const params = useParams();
  const id = Number(params.id);

  const { data: movie, isLoading } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMovieDetail(id),
    enabled: !!id,
  });

  if (isLoading) return <p className="text-center p-6">Loading...</p>;
  if (!movie) return <p className="text-center p-6">Movie not found</p>;

  const screenshots = [
    movie.medium_screenshot_image1,
    movie.medium_screenshot_image2,
    movie.medium_screenshot_image3,
  ].filter(Boolean);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row gap-6 mb-10">
        <img
          src={`https://images.weserv.nl/?url=${encodeURIComponent(
            movie.large_cover_image.replace("https://", "")
          )}` ?? "/no-image.png"}
          alt={movie.title}
          width={300}
          height={450}
          className="rounded shadow-lg"
        />
        <div>
          <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
          <p className="text-gray-500 mb-4">{movie.year} • {movie.runtime} min • {movie.language?.toUpperCase()}</p>
          <p className="text-yellow-600 font-semibold text-lg mb-4">⭐ {movie.rating}</p>
          <p className="text-gray-700 leading-relaxed">{movie.description_full}</p>
          {movie.genres && (
            <div className="flex flex-wrap gap-2 mt-4">
              {movie.genres.map((g: string) => (
                <span key={g} className="px-3 py-1 text-sm bg-gray-200 rounded-full">
                  {g}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cast Section */}
      {movie.cast && movie.cast.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Cast</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {movie.cast.slice(0, 8).map((actor: any) => (
              <div key={actor.imdb_code} className="text-center">
                {actor.url_small_image && <img
                  src={
                    actor.url_small_image
                    ? `https://images.weserv.nl/?url=${encodeURIComponent(
                        actor.url_small_image.replace("https://", "")
                      )}`
                    : "/no-image.png"}
                  alt={actor.name}
                  width={150}
                  height={200}
                  className="rounded-lg mx-auto mb-2"
                />}
                <p className="font-medium">{actor.name}</p>
                <p className="text-sm text-gray-500">{actor.character_name}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Screenshots Section */}
      {screenshots.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Screenshots</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {screenshots.map((img: string, idx: number) => (
              <img
                key={idx}
                src={`https://images.weserv.nl/?url=${encodeURIComponent(
                  img.replace("https://", "")
                )}`}
                alt={`screenshot-${idx}`}
                width={400}
                height={250}
                className="rounded-lg shadow"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
