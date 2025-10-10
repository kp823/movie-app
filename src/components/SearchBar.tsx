'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { FormEvent, useState, useEffect } from 'react'
import { Search } from 'lucide-react'

export default function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const qParam = searchParams.get('q') ?? ''
  const [q, setQ] = useState(qParam)

  // Keep input in sync with URL
  useEffect(() => {
    setQ(qParam)
  }, [qParam])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!q.trim()) return
    router.push(`/search?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className="relative">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search movies..."
          className="w-full rounded-md bg-gray-800 border border-gray-700 px-3 py-2 pr-12 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          type="submit"
          className="absolute right-1 top-1/2 -translate-y-1/2 px-3 py-1 bg-indigo-500 hover:bg-indigo-600 text-white rounded-md flex items-center justify-center"
        >
          <Search size={16} />
        </button>
      </div>
    </form>
  )
}
