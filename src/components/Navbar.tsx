import Link from 'next/link'
import SearchBar from './SearchBar'


export default function Navbar() {
    return (
        <nav className="bg-gray-800 border-b border-gray-700">
            <div className="container mx-auto px-4 py-3 flex items-center gap-6">
                <Link href="/" className="text-xl font-semibold">
                    Movie<span className="text-indigo-400">App</span>
                </Link>
                <div className="flex-1">
                    <SearchBar />
                </div>
                <Link href="/" className="hover:underline hidden md:inline-block">
                    Home
                </Link>
            </div>
        </nav>
    )
}