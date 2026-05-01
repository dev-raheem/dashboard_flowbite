'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Sidebar } from '@/components/sidebar'
import { UserTable } from '@/components/users/user-table'
import { UserDrawer } from '@/components/users/user-drawer'
import { UserDeleteConfirmation } from '@/components/users/user-delete-confirmation'
import Link from 'next/link'
import { Plus, Settings, Trash2, HelpCircle, MoreVertical } from 'lucide-react'

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  position: string
  country: string
  status: 'Active' | 'Offline' | 'Inactive'
  biography: string
  currentPassword: string
  newPassword: string
  avatar: string
}

const initialUsers: User[] = [
  {
    id: '1',
    firstName: 'Neil',
    lastName: 'Sims',
    email: 'neil.sims@flowbite.com',
    position: 'Front-end developer',
    country: 'United States',
    status: 'Active',
    biography: 'I love working with React and Flowbite.',
    currentPassword: '••••••••',
    newPassword: '',
    avatar: 'https://flowbite.com/docs/images/people/profile-picture-5.jpg',
  },
  {
    id: '2',
    firstName: 'Roberta',
    lastName: 'Casas',
    email: 'roberta.casas@flowbite.com',
    position: 'Designer',
    country: 'Spain',
    status: 'Active',
    biography: 'I love working with React and Flowbite.',
    currentPassword: '••••••••',
    newPassword: '',
    avatar: 'https://flowbite.com/docs/images/people/profile-picture-1.jpg',
  },
  {
    id: '3',
    firstName: 'Michael',
    lastName: 'Gough',
    email: 'michael.gough@flowbite.com',
    position: 'React developer',
    country: 'United Kingdom',
    status: 'Active',
    biography: 'I love working with React and Flowbite.',
    currentPassword: '••••••••',
    newPassword: '',
    avatar: 'https://flowbite.com/docs/images/people/profile-picture-2.jpg',
  },
  {
    id: '4',
    firstName: 'Jese',
    lastName: 'Leos',
    email: 'jese.leos@flowbite.com',
    position: 'Marketing',
    country: 'United States',
    status: 'Active',
    biography: 'I love working with React and Flowbite.',
    currentPassword: '••••••••',
    newPassword: '',
    avatar: 'https://flowbite.com/docs/images/people/profile-picture-3.jpg',
  },
  {
    id: '5',
    firstName: 'Bonnie',
    lastName: 'Green',
    email: 'bonnie.green@flowbite.com',
    position: 'UI/UX Engineer',
    country: 'Australia',
    status: 'Offline',
    biography: 'I love working with React and Flowbite.',
    currentPassword: '••••••••',
    newPassword: '',
    avatar: 'https://flowbite.com/docs/images/people/profile-picture-4.jpg',
  },
  {
    id: '6',
    firstName: 'Thomas',
    lastName: 'Lean',
    email: 'thomas.lean@flowbite.com',
    position: 'Vue developer',
    country: 'Germany',
    status: 'Active',
    biography: 'I love working with React and Flowbite.',
    currentPassword: '••••••••',
    newPassword: '',
    avatar: 'https://flowbite.com/docs/images/people/profile-picture-5.jpg',
  },
  {
    id: '7',
    firstName: 'Helene',
    lastName: 'Engels',
    email: 'helene.engels@flowbite.com',
    position: 'Product owner',
    country: 'Canada',
    status: 'Active',
    biography: 'I love working with React and Flowbite.',
    currentPassword: '••••••••',
    newPassword: '',
    avatar: 'https://flowbite.com/docs/images/people/profile-picture-1.jpg',
  },
]

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredUsers = users.filter((user) =>
    `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddUser = () => {
    setSelectedUser(null)
    setIsDrawerOpen(true)
  }

  const handleEditUser = (user: User) => {
    setSelectedUser(user)
    setIsDrawerOpen(true)
  }

  const handleDeleteUser = (id: string) => {
    const user = users.find((u) => u.id === id)
    if (user) {
      setSelectedUser(user)
      setIsDeleteOpen(true)
    }
  }

  const handleSaveUser = (user: User) => {
    if (selectedUser) {
      // Update existing user
      setUsers(users.map((u) => (u.id === user.id ? user : u)))
    } else {
      // Add new user
      setUsers([...users, user])
    }
    setIsDrawerOpen(false)
    setSelectedUser(null)
  }

  const handleConfirmDelete = () => {
    if (selectedUser) {
      setUsers(users.filter((u) => u.id !== selectedUser.id))
      setIsDeleteOpen(false)
      setSelectedUser(null)
    }
  }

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
            <Link href="/crud/users" className="hover:text-white cursor-pointer">
              Users
            </Link>
            <span>/</span>
            <span className="text-gray-500">List</span>
          </div>

          {/* Title and Actions */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h1 className="text-3xl font-bold text-white mb-4 md:mb-0">All users</h1>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
                <Settings className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
                <Trash2 className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
                <HelpCircle className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
                <MoreVertical className="w-5 h-5" />
              </button>
              <button
                onClick={handleAddUser}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add user
              </button>
              <button className="px-4 py-2 bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors">
                Export
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search for users"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Table */}
          <UserTable
            users={filteredUsers}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
          />
        </div>
      </main>

      {/* Drawer */}
      <UserDrawer
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false)
          setSelectedUser(null)
        }}
        onSave={handleSaveUser}
        user={selectedUser}
      />

      {/* Delete Confirmation */}
      <UserDeleteConfirmation
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false)
          setSelectedUser(null)
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
