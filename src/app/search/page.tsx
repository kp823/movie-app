import React from 'react'
import { searchMovies } from '@/lib/rapidapi'
import MovieCard from '@/components/MovieCard'

type Props = {
    searchParams: { q?: string }
}

export default async function SearchPage({ searchParams }: Props) {
    const q = searchParams.q ?? ''
    if (!q) {
        return <p>Type a query in the search box above.</p>
    }

    const results = await searchMovies(q, 1)

    return (
        <section>
            <h1 className="text-2xl font-bold mb-4">Search: {q}</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {results.results.length ? (
                    results.results.map((m: any) => <MovieCard key={m.id} movie={m} />)
                ) : (
                    <p>No results found.</p>
                )}
            </div>
        </section>
    )
}