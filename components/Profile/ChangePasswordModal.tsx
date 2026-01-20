"use client"

import * as React from "react"

interface ChangePasswordModalProps {
  openModal?: boolean
  onClose?: () => void
}

export default function ChangePasswordModal({
  openModal,
  onClose,
}: ChangePasswordModalProps) {
  if (!openModal) return null

  return (
    <div className="fixed inset-0 z-[1002] flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4">Change Password</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Change password form will be displayed here.
        </p>
        <button
          onClick={onClose}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Close
        </button>
      </div>
    </div>
  )
}
