import { User } from '@/app/crud/users/page'
import { Edit, Trash2 } from 'lucide-react'

interface UserTableProps {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (id: string) => void
}

export function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  if (users.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">No users found</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
      <table className="w-full table-auto">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider w-10">
              <input
                type="checkbox"
                className="w-4 h-4 rounded cursor-pointer"
                readOnly
              />
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-40">
              Name
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-48">
              Biography
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-32">
              Position
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-32">
              Country
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-20">
              Status
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-40">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-700/50 transition-colors">
              <td className="px-3 py-4">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded cursor-pointer"
                  readOnly
                />
              </td>
              <td className="px-3 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full" />
                  <div>
                    <div className="font-medium text-white text-sm">
                      {user.firstName} {user.lastName}
                    </div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-3 py-4 text-gray-400 text-sm max-w-xs truncate">
                {user.biography}
              </td>
              <td className="px-3 py-4 text-gray-300 text-sm">{user.position}</td>
              <td className="px-3 py-4 text-gray-300 text-sm">{user.country}</td>
              <td className="px-3 py-4">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    user.status === 'Active'
                      ? 'bg-green-900/20 text-green-400'
                      : user.status === 'Offline'
                        ? 'bg-red-900/20 text-red-400'
                        : 'bg-gray-700 text-gray-400'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full mr-2 ${
                      user.status === 'Active'
                        ? 'bg-green-400'
                        : user.status === 'Offline'
                          ? 'bg-red-400'
                          : 'bg-gray-500'
                    }`}
                  />
                  {user.status}
                </span>
              </td>
              <td className="px-3 py-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(user)}
                    className="px-3 py-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition-colors flex items-center gap-1 text-xs"
                  >
                    <Edit className="w-3 h-3" />
                    Edit user
                  </button>
                  <button
                    onClick={() => onDelete(user.id)}
                    className="px-3 py-2 bg-red-600 text-white rounded font-medium hover:bg-red-700 transition-colors flex items-center gap-1 text-xs border border-red-500"
                  >
                    <Trash2 className="w-3 h-3" />
                    Delete user
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
