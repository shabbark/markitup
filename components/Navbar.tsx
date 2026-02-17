'use client'

import { useState, useRef, useEffect } from 'react'
import { Search, ArrowUpDown, Download, LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useToast } from '@/lib/hooks/useToast'

interface NavbarProps {
  userEmail?: string
  userAvatar?: string
  onSearchClick?: () => void
  onSortClick?: () => void
  onExportClick?: () => void
  sortButtonRef?: React.RefObject<HTMLButtonElement | null>
}

export default function Navbar({ 
  userEmail, 
  userAvatar,
  onSearchClick,
  onSortClick,
  onExportClick,
  sortButtonRef
}: NavbarProps) {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const supabase = createClient()
  const router = useRouter()
  const { showSuccess } = useToast()

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    showSuccess('Logged out successfully')
    router.push('/')
  }

  return (
    <nav 
      className="sticky top-0 z-50"
      style={{
        height: 'clamp(64px, 10vw, 72px)',
        padding: '0 clamp(24px, 5vw, 48px)',
        backgroundColor: 'rgba(10, 10, 10, 0.8)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border-subtle)'
      }}
    >
      <div 
        style={{
          maxWidth: 'min(1200px, 100%)',
          margin: '0 auto',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Logo */}
        <h1 
          style={{ 
            fontSize: 'clamp(20px, 3.5vw, 24px)',
            fontWeight: 600,
            letterSpacing: '-0.02em',
            fontFamily: 'var(--font-logo)',
            color: 'var(--color-text-primary)'
          }}
        >
          markitup
        </h1>

        {/* Right Side Icons */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(16px, 2.5vw, 24px)'
          }}
        >
          {/* Search Icon */}
          <button
            onClick={onSearchClick}
            className="p-2 rounded-lg transition-all hover:bg-[var(--color-bg-tertiary)]"
            aria-label="Search"
          >
            <Search 
              className="w-5 h-5 transition-colors"
              style={{ color: 'var(--color-text-tertiary)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-tertiary)'}
            />
          </button>

          {/* Sort Icon */}
          <button
            ref={sortButtonRef}
            onClick={onSortClick}
            className="p-2 rounded-lg transition-all hover:bg-[var(--color-bg-tertiary)]"
            aria-label="Sort"
          >
            <ArrowUpDown 
              className="w-5 h-5 transition-colors"
              style={{ color: 'var(--color-text-tertiary)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-tertiary)'}
            />
          </button>

          {/* Export Icon */}
          <button
            onClick={onExportClick}
            className="p-2 rounded-lg transition-all hover:bg-[var(--color-bg-tertiary)]"
            aria-label="Export"
          >
            <Download 
              className="w-5 h-5 transition-colors"
              style={{ color: 'var(--color-text-tertiary)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-tertiary)'}
            />
          </button>

          {/* Profile Picture with Dropdown */}
          {userEmail && (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="w-8 h-8 rounded-full overflow-hidden border-2 border-transparent hover:border-[var(--color-accent-blue)] transition-all"
              >
                {userAvatar ? (
                  <img
                    src={userAvatar}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div 
                    className="w-full h-full flex items-center justify-center font-medium text-sm"
                    style={{ 
                      backgroundColor: 'var(--color-accent-blue)',
                      color: 'var(--color-text-primary)'
                    }}
                  >
                    {userEmail[0].toUpperCase()}
                  </div>
                )}
              </button>

              {/* Dropdown */}
              {showProfileDropdown && (
                <div
                  className="absolute right-0 mt-2 w-60 rounded-lg shadow-2xl overflow-hidden animate-[fadeInDown_200ms_ease-out]"
                  style={{
                    backgroundColor: 'var(--color-bg-secondary)',
                    border: '1px solid var(--color-border-subtle)',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.4)'
                  }}
                >
                  {/* Profile Info */}
                  <div className="p-3 flex items-center gap-3 border-b border-[var(--color-border-subtle)]">
                    {userAvatar ? (
                      <img src={userAvatar} alt="Profile" className="w-10 h-10 rounded-full" />
                    ) : (
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center font-medium"
                        style={{ 
                          backgroundColor: 'var(--color-accent-blue)',
                          color: 'var(--color-text-primary)'
                        }}
                      >
                        {userEmail[0].toUpperCase()}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p 
                        className="text-sm font-medium truncate"
                        style={{ color: 'var(--color-text-primary)' }}
                      >
                        {userEmail}
                      </p>
                    </div>
                  </div>

                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    className="w-full p-3 flex items-center gap-3 text-left transition-colors hover:bg-[var(--color-bg-tertiary)]"
                  >
                    <LogOut className="w-4 h-4" style={{ color: 'var(--color-red)' }} />
                    <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                      Logout
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
