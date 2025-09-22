import React from 'react'
import { getMoviesByGenre, getGenres } from '@/lib/rapidapi'
import MovieCard from '@/components/MovieCard'

type Props = {
    params: { id: string }
}

export default async function GenrePage({ params }: Props) {
    const genreId = params.id
    const [movies, genres] = await Promise.all([getMoviesByGenre(genreId), getGenres()])
    const genre = genres.find((g: any) => String(g.id) === String(genreId))

    return (
        <section>
            <h1 className="text-2xl font-bold mb-4">Genre: {genre?.name || 'Unknown'}</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {movies.results.map((m: any) => (
                    <MovieCard key={m.id} movie={m} />
                ))}
            </div>
        </section>
    )
}