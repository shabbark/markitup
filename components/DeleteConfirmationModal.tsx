'use client'

import { useEffect } from 'react'
import { Trash2 } from 'lucide-react'

interface DeleteConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title?: string
  count?: number
}

export default function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  count
}: DeleteConfirmationModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const isBulkDelete = count !== undefined && count > 0
  const heading = isBulkDelete ? `Delete ${count} Bookmark${count > 1 ? 's' : ''}?` : 'Delete Bookmark?'
  const message = isBulkDelete 
    ? `Are you sure you want to delete ${count} bookmark${count > 1 ? 's' : ''}? This action cannot be undone.`
    : `Are you sure you want to delete "${title}"? This action cannot be undone.`

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-200"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(8px)'
      }}
      onClick={onClose}
    >
      <div
        className="transition-all duration-200"
        style={{
          width: 'min(400px, 90vw)',
          backgroundColor: 'var(--color-bg-secondary)',
          border: '1px solid var(--color-border-subtle)',
          borderRadius: '12px',
          padding: 'clamp(20px, 4vw, 24px)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6)',
          animation: 'modalEnter 200ms ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <Trash2 
            size={32} 
            style={{ color: 'var(--color-text-tertiary)' }}
          />
        </div>

        {/* Heading */}
        <h2 
          style={{
            fontSize: '18px',
            fontWeight: 600,
            color: '#ffffff',
            marginBottom: '12px',
            textAlign: 'left'
          }}
        >
          {heading}
        </h2>

        {/* Message */}
        <p 
          style={{
            fontSize: '14px',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.6,
            marginBottom: '24px',
            textAlign: 'left'
          }}
        >
          {message}
        </p>

        {/* Buttons */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '12px'
          }}
        >
          <button
            onClick={onClose}
            className="transition-all duration-200"
            style={{
              background: 'transparent',
              border: '1px solid var(--color-border-subtle)',
              color: '#ffffff',
              height: '40px',
              padding: '0 20px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            Cancel
          </button>

          <button
            onClick={() => {
              onConfirm()
              onClose()
            }}
            className="transition-all duration-200"
            style={{
              backgroundColor: 'var(--color-red)',
              color: '#ffffff',
              border: 'none',
              height: '40px',
              padding: '0 20px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-red-hover)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-red)'
            }}
          >
            Delete
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes modalEnter {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  )
}
