import Link from 'next/link'
import Image from 'next/image'
// import { Movie } from '@/lib/rapidapi'

function posterUrl(path: string | null, size = 'w342') {
    return path ? `https://image.tmdb.org/t/p/${size}${path}` : '/placeholder.png'
}

export default function MovieCard({ movie }: { movie: any }) {
    return (
        <Link href={`/movie/${movie.id}`} className="block group">
            <div className="rounded overflow-hidden shadow-md bg-gray-800 hover:shadow-lg transition">
                <div className="aspect-w-2 aspect-h-3 relative">
                    <Image
                    src={posterUrl(movie.poster_path)}
                    alt={movie.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    style={{ objectFit: 'cover' }}
                    />
                </div>
                <div className="p-2">
                    <h3 className="text-sm font-semibold truncate">{movie.title}</h3>
                    <p className="text-xs text-gray-400">{movie.release_date}</p>
                </div>
            </div>
        </Link>
    )
}