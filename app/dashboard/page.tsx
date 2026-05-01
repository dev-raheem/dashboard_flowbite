'use client'

import { Navbar } from '@/components/navbar'
import { Sidebar } from '@/components/sidebar'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <Sidebar />
      <main className="md:ml-64 pt-16">
        <div className="p-4 md:p-8">
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 mt-4">Dashboard content coming soon...</p>
        </div>
      </main>
    </div>
  )
}
