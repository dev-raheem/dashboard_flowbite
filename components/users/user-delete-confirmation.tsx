'use client'

import { AlertCircle } from 'lucide-react'

interface UserDeleteConfirmationProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

export function UserDeleteConfirmation({
  isOpen,
  onClose,
  onConfirm,
}: UserDeleteConfirmationProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-40 transition-opacity pointer-events-auto"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 max-w-sm w-full mx-4 shadow-2xl">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-red-900 bg-opacity-20 rounded-full">
              <AlertCircle className="w-12 h-12 text-red-500" />
            </div>
          </div>

          {/* Message */}
          <div className="text-center mb-8">
            <p className="text-white text-lg font-medium">
              Are you sure you want to delete this user?
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Yes, I&apos;m sure
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors border border-gray-600"
            >
              No, cancel
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
