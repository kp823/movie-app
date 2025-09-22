import './globals.css'
import React from 'react'
import { ReactQueryProvider } from '@/lib/query-client'
import Navbar from '@/components/Navbar'


export const metadata = {
  title: 'MovieApp',
  description: 'Movie listing using TMDB API'
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ReactQueryProvider>
        <Navbar />
        <main className="container mx-auto px-4 py-6">{children}</main>
        </ReactQueryProvider>
      </body>
    </html>
  )
}