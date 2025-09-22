'use client'
import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'

export default function SearchBar() {
    const router = useRouter()
    const [q, setQ] = useState('')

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
                className="w-full rounded-md bg-gray-900 border border-gray-700 px-3 py-2"
                />
            </div>
        </form>
    );
}