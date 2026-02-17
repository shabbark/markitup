'use client'

import { useState } from 'react'
import { Copy, Trash2, Check, Edit2 } from 'lucide-react'
import { Bookmark } from '@/types/database.types'
import { formatDate, truncateText, copyToClipboard } from '@/lib/utils'
import { useToast } from '@/lib/hooks/useToast'

interface BookmarkCardProps {
  bookmark: Bookmark
  onDelete: (bookmark: Bookmark) => void
  onEdit?: (bookmark: Bookmark) => void
  selected: boolean
  onToggleSelect: (id: string) => void
}

export default function BookmarkCard({
  bookmark,
  onDelete,
  onEdit,
  selected,
  onToggleSelect,
}: BookmarkCardProps) {
  const [copied, setCopied] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const { showSuccess } = useToast()

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation()
    const success = await copyToClipboard(bookmark.url)
    if (success) {
      setCopied(true)
      showSuccess('URL copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete(bookmark)
  }

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onEdit) {
      onEdit(bookmark)
    }
  }

  return (
    <div
      className="group transition-colors cursor-pointer relative"
      style={{
        backgroundColor: isHovered ? 'var(--color-bg-secondary)' : 'transparent',
        borderBottom: '1px solid var(--color-border-subtle)',
        padding: 'clamp(16px, 2.5vw, 20px) 0'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(12px, 2vw, 16px)'
        }}
      >
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggleSelect(bookmark.id)}
          style={{
            width: 'clamp(16px, 2vw, 18px)',
            height: 'clamp(16px, 2vw, 18px)',
            borderRadius: '4px',
            cursor: 'pointer',
            accentColor: 'var(--color-accent-blue)',
            border: '1.5px solid var(--color-border-subtle)'
          }}
          onClick={(e) => e.stopPropagation()}
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              className="font-medium truncate transition-colors"
              style={{
                fontSize: 'clamp(15px, 2.5vw, 16px)',
                color: isHovered ? 'var(--color-accent-blue)' : 'var(--color-text-primary)',
                marginBottom: '4px'
              }}
            >
              {bookmark.title}
            </h3>
            <p
              className="truncate"
              style={{ 
                fontSize: 'clamp(12px, 1.8vw, 13px)',
                color: 'var(--color-text-tertiary)',
                maxWidth: 'min(600px, 70vw)'
              }}
            >
              {truncateText(bookmark.url, 80)}
            </p>
          </a>
        </div>

        {/* Timestamp */}
        <span
          className="ml-auto mr-4 hidden md:block"
          style={{ 
            fontSize: 'clamp(12px, 1.8vw, 13px)',
            color: 'var(--color-text-tertiary)'
          }}
        >
          {formatDate(bookmark.created_at)}
        </span>

        {/* Action Icons */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(8px, 1.5vw, 12px)'
          }}
        >
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100"
            title="Copy URL"
            style={{
              color: copied ? 'var(--color-accent-blue)' : 'var(--color-text-tertiary)'
            }}
            onMouseEnter={(e) => !copied && (e.currentTarget.style.color = 'var(--color-accent-blue)')}
            onMouseLeave={(e) => !copied && (e.currentTarget.style.color = 'var(--color-text-tertiary)')}
          >
            {copied ? (
              <Check style={{ width: 'clamp(16px, 2vw, 18px)', height: 'clamp(16px, 2vw, 18px)' }} />
            ) : (
              <Copy style={{ width: 'clamp(16px, 2vw, 18px)', height: 'clamp(16px, 2vw, 18px)' }} />
            )}
          </button>
          <button
            onClick={handleEdit}
            className="p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100"
            title="Edit"
            style={{
              color: 'var(--color-text-tertiary)'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-accent-blue)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-tertiary)')}
          >
            <Edit2 style={{ width: 'clamp(16px, 2vw, 18px)', height: 'clamp(16px, 2vw, 18px)' }} />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100"
            title="Delete"
            style={{
              color: 'var(--color-text-tertiary)'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-red)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-tertiary)')}
          >
            <Trash2 style={{ width: 'clamp(16px, 2vw, 18px)', height: 'clamp(16px, 2vw, 18px)' }} />
          </button>
        </div>
      </div>
    </div>
  )
}
