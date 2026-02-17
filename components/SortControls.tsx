'use client'

import { useEffect, useRef } from 'react'
import { Check } from 'lucide-react'

export type SortOption = 'date-desc' | 'date-asc' | 'title-asc' | 'title-desc'

interface SortControlsProps {
  value: SortOption
  onChange: (value: SortOption) => void
  isOpen: boolean
  onClose: () => void
  triggerRef?: React.RefObject<HTMLButtonElement | null>
}

const sortOptions = [
  { value: 'date-desc' as SortOption, label: 'Newest First' },
  { value: 'date-asc' as SortOption, label: 'Oldest First' },
  { value: 'title-asc' as SortOption, label: 'Title (A-Z)' },
  { value: 'title-desc' as SortOption, label: 'Title (Z-A)' },
]

export default function SortControls({ value, onChange, isOpen, onClose, triggerRef }: SortControlsProps) {
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose()
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, onClose])

  if (!isOpen) return null

  // Calculate position relative to trigger button
  let positionStyle: React.CSSProperties = {}
  
  if (triggerRef?.current) {
    const rect = triggerRef.current.getBoundingClientRect()
    positionStyle = {
      position: 'fixed',
      top: `${rect.bottom + 8}px`,
      right: `${window.innerWidth - rect.right}px`,
      zIndex: 50
    }
  } else {
    // Fallback to relative positioning
    positionStyle = {
      position: 'absolute',
      right: 0,
      top: '100%',
      marginTop: '8px'
    }
  }

  return (
    <div
      ref={dropdownRef}
      className="w-48 rounded-lg overflow-hidden animate-[fadeIn_200ms_ease-out]"
      style={{
        ...positionStyle,
        backgroundColor: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-border-subtle)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
        padding: '8px'
      }}
    >
      {sortOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => {
            onChange(option.value)
            onClose()
          }}
          className="w-full px-3 py-3 rounded-md flex items-center justify-between transition-colors text-left"
          style={{
            backgroundColor: value === option.value ? 'var(--color-bg-tertiary)' : 'transparent',
            color: value === option.value ? 'var(--color-accent-blue)' : 'var(--color-text-secondary)'
          }}
          onMouseEnter={(e) => {
            if (value !== option.value) {
              e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)'
            }
          }}
          onMouseLeave={(e) => {
            if (value !== option.value) {
              e.currentTarget.style.backgroundColor = 'transparent'
            }
          }}
        >
          <span className="text-sm">{option.label}</span>
          {value === option.value && (
            <Check className="w-4 h-4" style={{ color: 'var(--color-accent-blue)' }} />
          )}
        </button>
      ))}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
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
