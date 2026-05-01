import { Navbar } from '@/components/navbar'
import { Sidebar } from '@/components/sidebar'

export default function Home() {
  return (
    <div className="bg-gray-900 min-h-screen">
      <Navbar />
      <Sidebar />
      <div className="pt-16 md:ml-64">
        <main className="p-6">
          <div className="max-w-7xl">
            <h1 className="text-3xl font-bold text-white mb-6">Dashboard</h1>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <p className="text-gray-300">Welcome to Flowbite Dashboard. More content coming soon!</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
