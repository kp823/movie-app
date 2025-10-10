'use client'

import React from 'react'

type BadgeProps = {
  text: string
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'gray' | 'indigo'
  className?: string
}

export default function Badge({ text, color = 'gray', className = '' }: BadgeProps) {
  const colors: Record<string, string> = {
    blue: 'bg-blue-500 text-white',
    green: 'bg-green-500 text-white',
    red: 'bg-red-500 text-white',
    yellow: 'bg-yellow-400 text-black',
    gray: 'bg-gray-300 text-black',
    indigo: 'bg-indigo-500 text-white',
  }

  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${colors[color]} ${className}`}
    >
      {text}
    </span>
  )
}
