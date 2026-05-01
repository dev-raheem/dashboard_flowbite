'use client'

import Image from 'next/image'
import { Bell, Grid3x3, Moon, Star } from 'lucide-react'

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-gray-800 border-b border-gray-700 z-50">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Left section - Logo and Search */}
        <div className="flex items-center gap-8 flex-1">
          <div className="flex items-center gap-3 min-w-fit">
            <Image
              src="https://flowbite-admin-dashboard.vercel.app/images/logo.svg"
              alt="Flowbite Logo"
              width={32}
              height={32}
              className="w-8 h-8"
            />
            <span className="text-white font-bold text-lg">Flowbite</span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search"
                className="w-full px-4 py-2 bg-gray-700 text-white placeholder-gray-400 rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <svg
                className="absolute right-3 top-2.5 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Right section - Icons and Profile */}
        <div className="flex items-center gap-4 ml-8">
          {/* Star Button */}
          <button className="hidden sm:flex items-center gap-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors">
            <Star className="w-4 h-4" />
            <span className="text-sm font-medium">Star</span>
            <span className="text-xs text-gray-400">2,826</span>
          </button>

          {/* Notification Icon */}
          <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
          </button>

          {/* Theme Toggle */}
          <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
            <Moon className="w-5 h-5" />
          </button>

          {/* Apps Grid */}
          <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
            <Grid3x3 className="w-5 h-5" />
          </button>

          {/* Profile Picture */}
          <button className="ml-2">
            <Image
              src="/profile-picture.jpg"
              alt="Profile"
              width={32}
              height={32}
              className="w-8 h-8 rounded-full"
            />
          </button>
        </div>
      </div>
    </nav>
  )
}
