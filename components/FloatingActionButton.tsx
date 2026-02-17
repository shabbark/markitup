'use client'

import { Plus } from 'lucide-react'

interface FloatingActionButtonProps {
  onClick: () => void
}

export default function FloatingActionButton({ onClick }: FloatingActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed transition-all hover:scale-105 active:scale-95 z-40"
      style={{
        bottom: 'clamp(24px, 5vw, 48px)',
        right: 'clamp(24px, 5vw, 48px)',
        width: 'clamp(56px, 10vw, 64px)',
        height: 'clamp(56px, 10vw, 64px)',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: 'none',
        cursor: 'pointer',
        backgroundColor: 'var(--color-accent-blue)',
        boxShadow: '0 4px 16px rgba(96, 165, 250, 0.3)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 6px 24px rgba(96, 165, 250, 0.4)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(96, 165, 250, 0.3)'
      }}
      aria-label="Add bookmark"
    >
      <Plus 
        style={{ 
          width: 'clamp(24px, 4vw, 28px)',
          height: 'clamp(24px, 4vw, 28px)',
          color: 'var(--color-text-primary)' 
        }} 
      />
    </button>
  )
}
