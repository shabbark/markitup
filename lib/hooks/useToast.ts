'use client'

import toast from 'react-hot-toast'

export function useToast() {
  const showSuccess = (message: string) => {
    toast.success(message, {
      duration: 3000,
      position: 'bottom-right',
      style: {
        background: '#60a5fa',
        color: '#fff',
      },
    })
  }

  const showError = (message: string) => {
    toast.error(message, {
      duration: 4000,
      position: 'bottom-right',
      style: {
        background: '#EF4444',
        color: '#fff',
      },
    })
  }

  const showInfo = (message: string) => {
    toast(message, {
      duration: 3000,
      position: 'bottom-right',
      style: {
        background: '#3B82F6',
        color: '#fff',
      },
    })
  }

  return { showSuccess, showError, showInfo }
}
