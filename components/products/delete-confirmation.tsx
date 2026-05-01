'use client'

import { X, AlertCircle } from 'lucide-react'

interface DeleteConfirmationProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

export function DeleteConfirmation({ isOpen, onClose, onConfirm }: DeleteConfirmationProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-40 transition-opacity pointer-events-auto"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full md:w-96 bg-gray-800 border-l border-gray-700 z-50 overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-gray-700 bg-gray-800">
          <h2 className="text-lg font-semibold text-white">DELETE ITEM</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 gap-6">
          {/* Warning Icon */}
          <div className="p-4 bg-red-900 bg-opacity-20 rounded-full">
            <AlertCircle className="w-12 h-12 text-red-500" />
          </div>

          {/* Message */}
          <div className="text-center">
            <p className="text-white text-lg">Are you sure you want to delete this product?</p>
          </div>

          {/* Buttons */}
          <div className="w-full flex gap-4 pt-6">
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
