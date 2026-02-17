'use client'

import { useState, useEffect } from 'react'
import { X, Loader2 } from 'lucide-react'
import { isValidUrl, Bookmark } from '@/lib/utils'

interface EditBookmarkModalProps {
  isOpen: boolean
  onClose: () => void
  onUpdate: (id: string, url: string, title: string) => Promise<boolean>
  bookmark: Bookmark | null
}

export default function EditBookmarkModal({ isOpen, onClose, onUpdate, bookmark }: EditBookmarkModalProps) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Set initial values when bookmark changes
  useEffect(() => {
    if (bookmark) {
      setUrl(bookmark.url)
      setTitle(bookmark.title)
    }
  }, [bookmark])

  // Close on Escape key
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!url.trim()) {
      setError('URL is required')
      return
    }

    if (!isValidUrl(url)) {
      setError('Please enter a valid URL')
      return
    }

    if (!title.trim()) {
      setError('Title is required')
      return
    }

    if (!bookmark) return

    setLoading(true)
    const success = await onUpdate(bookmark.id, url, title)
    setLoading(false)

    if (success) {
      onClose()
    }
  }

  const handleClose = () => {
    setError('')
    onClose()
  }

  if (!isOpen || !bookmark) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-[fadeIn_300ms_ease-out]"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(8px)'
        }}
        onClick={handleClose}
      >
        {/* Modal */}
        <div
          className="w-full rounded-xl animate-[scaleIn_300ms_ease-out]"
          style={{
            maxWidth: 'min(540px, 90vw)',
            padding: 'clamp(20px, 4vw, 32px)',
            backgroundColor: 'var(--color-bg-secondary)',
            border: '1px solid var(--color-border-subtle)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6)'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2
              className="text-xl font-semibold"
              style={{ color: 'var(--color-text-primary)' }}
            >
              Edit Bookmark
            </h2>
            <button
              onClick={handleClose}
              className="p-1 rounded-lg transition-colors hover:bg-[var(--color-bg-tertiary)]"
              aria-label="Close"
            >
              <X className="w-5 h-5" style={{ color: 'var(--color-text-tertiary)' }} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* URL Input */}
            <div>
              <label
                className="block text-sm mb-2"
                style={{ color: 'var(--color-text-tertiary)' }}
              >
                URL
              </label>
              <input
                type="text"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value)
                  setError('')
                }}
                className="w-full h-12 px-4 rounded-lg text-sm outline-none transition-colors"
                style={{
                  backgroundColor: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border-subtle)',
                  color: 'var(--color-text-primary)'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-border-focus)'}
                onBlur={(e) => e.currentTarget.style.borderColor = 'var(--color-border-subtle)'}
                disabled={loading}
                autoFocus
              />
            </div>

            {/* Title Input */}
            <div>
              <label
                className="block text-sm mb-2"
                style={{ color: 'var(--color-text-tertiary)' }}
              >
                Title
              </label>
              <input
                type="text"
                placeholder="Bookmark title"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value)
                  setError('')
                }}
                className="w-full h-12 px-4 rounded-lg text-sm outline-none transition-colors"
                style={{
                  backgroundColor: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border-subtle)',
                  color: 'var(--color-text-primary)'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-border-focus)'}
                onBlur={(e) => e.currentTarget.style.borderColor = 'var(--color-border-subtle)'}
                disabled={loading}
              />
              {error && (
                <p className="text-xs mt-2" style={{ color: 'var(--color-red)' }}>
                  {error}
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={handleClose}
                className="h-11 px-6 rounded-lg text-sm font-medium transition-colors"
                style={{
                  border: '1px solid var(--color-border-subtle)',
                  color: 'var(--color-text-primary)',
                  backgroundColor: 'transparent'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-11 px-6 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                style={{
                  backgroundColor: 'var(--color-accent-blue)',
                  color: 'var(--color-text-primary)',
                  opacity: loading ? 0.7 : 1,
                  border: 'none',
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
                onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = 'var(--color-accent-blue-hover)')}
                onMouseLeave={(e) => !loading && (e.currentTarget.style.backgroundColor = 'var(--color-accent-blue)')}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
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
    </>
  )
}
