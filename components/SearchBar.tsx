'use client'

import { useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  isOpen: boolean
  onClose: () => void
}

export default function SearchBar({ value, onChange, isOpen, onClose }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="w-full animate-[slideDown_300ms_ease-out]"
      style={{
        height: 'clamp(48px, 8vw, 56px)',
        padding: '0 clamp(24px, 5vw, 48px)',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'var(--color-bg-secondary)',
        borderBottom: '1px solid var(--color-border-subtle)'
      }}
    >
      <div 
        style={{
          maxWidth: 'min(1200px, 100%)',
          margin: '0 auto',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(8px, 1.5vw, 12px)'
        }}
      >
        <Search className="w-5 h-5" style={{ color: 'var(--color-text-tertiary)' }} />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search bookmarks by title or URL..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent outline-none text-[15px]"
          style={{ color: 'var(--color-text-primary)' }}
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="p-1 rounded-lg transition-colors hover:bg-[var(--color-bg-tertiary)]"
            aria-label="Clear search"
          >
            <X style={{ width: 'clamp(18px, 2.5vw, 20px)', height: 'clamp(18px, 2.5vw, 20px)', color: 'var(--color-text-tertiary)' }} />
          </button>
        )}
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
