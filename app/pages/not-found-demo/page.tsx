'use client'

import { Navbar } from '@/components/navbar'
import { Sidebar } from '@/components/sidebar'
import Link from 'next/link'

export default function NotFoundDemoPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <Sidebar />
      <main className="md:ml-64 pt-16">
        <div className="p-4 md:p-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/dashboard" className="hover:text-white cursor-pointer">
              Home
            </Link>
            <span>/</span>
            <span className="hover:text-white cursor-pointer">Pages</span>
            <span>/</span>
            <span className="text-gray-500">404 Not Found</span>
          </div>

          <h1 className="text-3xl font-bold text-white">404 Not Found</h1>
          <p className="text-gray-400 mt-4">404 page demo coming soon...</p>
        </div>
      </main>
    </div>
  )
}
