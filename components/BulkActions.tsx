'use client'

import { Trash2 } from 'lucide-react'

interface BulkActionsProps {
  selectedCount: number
  totalCount: number
  onSelectAll: () => void
  onDeselectAll: () => void
  onDeleteSelected: () => void
  allSelected: boolean
}

export default function BulkActions({
  selectedCount,
  totalCount,
  onSelectAll,
  onDeselectAll,
  onDeleteSelected,
  allSelected,
}: BulkActionsProps) {
  if (selectedCount === 0) return null

  return (
    <div
      className="w-full animate-[slideDown_200ms_ease-out]"
      style={{
        height: 'clamp(48px, 8vw, 56px)',
        padding: '0 clamp(24px, 5vw, 48px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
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
          justifyContent: 'space-between'
        }}
      >
        {/* Left side */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(12px, 2vw, 16px)'
          }}
        >
          <span 
            style={{ 
              fontSize: 'clamp(13px, 1.8vw, 14px)',
              fontWeight: 500,
              color: 'var(--color-text-primary)'
            }}
          >
            {selectedCount} selected
          </span>
          <label 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer'
            }}
          >
            <input
              type="checkbox"
              checked={allSelected}
              onChange={allSelected ? onDeselectAll : onSelectAll}
              style={{
                width: 'clamp(16px, 2vw, 18px)',
                height: 'clamp(16px, 2vw, 18px)',
                borderRadius: '4px',
                cursor: 'pointer',
                accentColor: 'var(--color-accent-blue)',
                border: '1.5px solid var(--color-border-subtle)'
              }}
            />
            <span 
              style={{ 
                fontSize: 'clamp(13px, 1.8vw, 14px)',
                color: 'var(--color-text-tertiary)'
              }}
            >
              Select all
            </span>
          </label>
        </div>

        {/* Right side - Delete button */}
        <button
          onClick={onDeleteSelected}
          className="rounded-lg transition-colors"
          style={{
            padding: 'clamp(6px, 1vw, 8px) clamp(16px, 2.5vw, 20px)',
            fontSize: 'clamp(13px, 1.8vw, 14px)',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--color-red)',
            backgroundColor: 'rgba(239, 68, 68, 0.1)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.2)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'
          }}
        >
          <Trash2 style={{ width: 'clamp(14px, 2vw, 16px)', height: 'clamp(14px, 2vw, 16px)' }} />
          Delete Selected
        </button>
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
