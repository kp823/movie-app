'use client'

import Link from 'next/link'
import SearchBar from './SearchBar'

export default function Navbar() {
  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Site Name / Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-white hover:text-indigo-400 transition"
        >
          Movie<span className="text-indigo-400">App</span>
        </Link>

        {/* Search Bar */}
        <div className="w-full max-w-md">
          <SearchBar />
        </div>
      </div>
    </nav>
  )
}
