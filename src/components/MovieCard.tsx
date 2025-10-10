import Link from 'next/link'
import Image from 'next/image'
import Badge from './Badge'

export default function MovieCard({ movie }: { readonly movie: any }) {
  const poster =
    movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : '/no-image.png'

  return (
    <Link href={`/movie/${movie.imdbID}`} className="block group">
      <div className="rounded overflow-hidden shadow-md bg-gray-800 hover:shadow-lg transition transform hover:scale-105">
        <div className="relative aspect-[2/3]">
          <Image
            src={poster}
            alt={movie.Title}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
            style={{ objectFit: 'cover' }}
            className="transition-opacity duration-200 group-hover:opacity-90"
          />
        </div>

        <div className="p-3">
          <h3 className="text-sm font-semibold truncate text-white group-hover:text-blue-400">
            {movie.Title}
          </h3>
          <p className="text-xs text-gray-400">{movie.Year}</p>
          
          {/* Movie type as Badge */}
          {movie.Type && (
            <Badge text={movie.Type} color="yellow" />
          )}
        </div>
      </div>
    </Link>
  )
}
