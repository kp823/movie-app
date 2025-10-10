'use client';

import { useState, useEffect } from 'react'
import { useQuery, UseQueryResult } from '@tanstack/react-query'
import { searchMovies } from '@/lib/omdb'
import MovieCard from '@/components/MovieCard'
import { useSearchParams } from 'next/navigation'

type OMDbMovie = {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
}

type OMDbResponse = {
  Search?: OMDbMovie[]
  totalResults?: string
  Response: 'True' | 'False'
  Error?: string
}

export default function SearchResultsClient() {
  const searchParams = useSearchParams()
  const searchTerm = searchParams.get('q') ?? ''
  const [page, setPage] = useState(1)

  // Reset page when search term changes
  useEffect(() => {
    setPage(1)
  }, [searchTerm])

  const { data, isLoading, isError }: UseQueryResult<OMDbResponse, Error> =
    useQuery({
      queryKey: ['search', searchTerm, page],
      queryFn: () => searchMovies(searchTerm, page),
      enabled: !!searchTerm,
    })

  const movies = data?.Search ?? []
  const totalResults = Number(data?.totalResults ?? 0)
  const totalPages = Math.ceil(totalResults / 10)

  return (
    <div className="p-6">
      {searchTerm && (
        <h1 className="text-3xl font-bold mb-6 text-center">
          🔍 Results for: <span className="text-blue-400">{searchTerm}</span>
        </h1>
      )}

      {/* Loading / Error */}
      {isLoading && <p className="text-center">Loading...</p>}
      {isError && <p className="text-center text-red-500">Error fetching movies.</p>}
      {!isLoading && data?.Response === 'False' && (
        <p className="text-center text-gray-400">{data.Error ?? 'No results found.'}</p>
      )}

      {/* Movie Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8 flex-wrap">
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
  )
}
