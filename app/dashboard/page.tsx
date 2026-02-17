'use client'

import { useEffect, useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useBookmarks } from '@/lib/hooks/useBookmarks'
import Navbar from '@/components/Navbar'
import FloatingActionButton from '@/components/FloatingActionButton'
import AddBookmarkModal from '@/components/AddBookmarkModal'
import EditBookmarkModal from '@/components/EditBookmarkModal'
import DeleteConfirmationModal from '@/components/DeleteConfirmationModal'
import SearchBar from '@/components/SearchBar'
import SortControls, { SortOption } from '@/components/SortControls'
import BulkActions from '@/components/BulkActions'
import BookmarkCard from '@/components/BookmarkCard'
import { Bookmark as BookmarkType } from '@/types/database.types'
import { Loader2, BookmarkX } from 'lucide-react'
import { exportToJSON, groupBookmarksByTime, sortGroupKeys, getGroupLabel, Bookmark } from '@/lib/utils'
import { useToast } from '@/lib/hooks/useToast'
import { useMemo } from 'react'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [bookmarkToEdit, setBookmarkToEdit] = useState<Bookmark | null>(null)
  const [showSearch, setShowSearch] = useState(false)
  const [showSort, setShowSort] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOption, setSortOption] = useState<SortOption>('date-desc')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  
  // Delete confirmation state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [bookmarkToDelete, setBookmarkToDelete] = useState<Bookmark | null>(null)
  const [bulkDeleteCount, setBulkDeleteCount] = useState(0)
  
  const sortButtonRef = useRef<HTMLButtonElement>(null)
  const supabase = createClient()
  const { showSuccess, showInfo } = useToast()
  const { bookmarks, loading: bookmarksLoading, addBookmark, updateBookmark, deleteBookmark, deleteMultiple } = useBookmarks()

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }
    getUser()
  }, [])

  // Filter bookmarks
  const filteredBookmarks = useMemo(() => {
    return bookmarks.filter(
      (bookmark) =>
        bookmark.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bookmark.url.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [bookmarks, searchQuery])

  // Sort bookmarks
  const sortedBookmarks = useMemo(() => {
    const sorted = [...filteredBookmarks]
    switch (sortOption) {
      case 'date-desc':
        return sorted.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      case 'date-asc':
        return sorted.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
      case 'title-asc':
        return sorted.sort((a, b) => a.title.localeCompare(b.title))
      case 'title-desc':
        return sorted.sort((a, b) => b.title.localeCompare(a.title))
      default:
        return sorted
    }
  }, [filteredBookmarks, sortOption])

  const handleToggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedIds(newSelected)
  }

  const handleSelectAll = () => {
    setSelectedIds(new Set(sortedBookmarks.map((b) => b.id)))
  }

  const handleDeselectAll = () => {
    setSelectedIds(new Set())
  }

  const handleDeleteClick = (bookmark: Bookmark) => {
    setBookmarkToDelete(bookmark)
    setBulkDeleteCount(0)
    setShowDeleteConfirm(true)
  }

  const handleEditClick = (bookmark: Bookmark) => {
    setBookmarkToEdit(bookmark)
    setShowEditModal(true)
  }

  const handleUpdateBookmark = async (id: string, url: string, title: string) => {
    return await updateBookmark(id, url, title)
  }

  const handleBulkDeleteClick = () => {
    setBulkDeleteCount(selectedIds.size)
    setBookmarkToDelete(null)
    setShowDeleteConfirm(true)
  }

  const handleConfirmDelete = () => {
    if (bookmarkToDelete) {
      // Single delete
      deleteBookmark(bookmarkToDelete.id)
      showSuccess('Bookmark deleted')
    } else if (bulkDeleteCount > 0) {
      // Bulk delete
      deleteMultiple(Array.from(selectedIds))
      showSuccess(`${bulkDeleteCount} bookmark${bulkDeleteCount > 1 ? 's' : ''} deleted`)
      setSelectedIds(new Set())
    }
  }

  const handleExport = () => {
    if (bookmarks.length === 0) {
      showInfo('No bookmarks to export')
      return
    }
    const filename = `markitup-bookmarks-${new Date().toISOString().split('T')[0]}.json`
    exportToJSON(bookmarks, filename)
    showSuccess('Bookmarks exported successfully')
  }

  // Determine if we should show grouping
  const shouldGroup = sortOption === 'date-desc' || sortOption === 'date-asc'

  // Group bookmarks by time if using date sorting
  const groupedBookmarks = useMemo(() => {
    if (!shouldGroup) return null
    return groupBookmarksByTime(sortedBookmarks as Bookmark[])
  }, [sortedBookmarks, shouldGroup])

  const sortedGroupKeys = useMemo(() => {
    if (!groupedBookmarks) return []
    const keys = Object.keys(groupedBookmarks)
    return sortOption === 'date-asc' ? keys.reverse() : sortGroupKeys(keys)
  }, [groupedBookmarks, sortOption])

  if (loading) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: 'var(--color-bg-primary)' }}
      >
        <Loader2 className="w-8 h-8 animate-spin" style={{ color: 'var(--color-accent-blue)' }} />
      </div>
    )
  }

  return (
    <div 
      className="min-h-screen"
      style={{ backgroundColor: 'var(--color-bg-primary)' }}
    >
      <Navbar
        userEmail={user?.email}
        userAvatar={user?.user_metadata?.avatar_url}
        onSearchClick={() => setShowSearch(!showSearch)}
        onSortClick={() => setShowSort(!showSort)}
        onExportClick={handleExport}
        sortButtonRef={sortButtonRef}
      />

      {/* Search Bar */}
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        isOpen={showSearch}
        onClose={() => setShowSearch(false)}
      />

      {/* Bulk Actions */}
      <BulkActions
        selectedCount={selectedIds.size}
        totalCount={sortedBookmarks.length}
        onSelectAll={handleSelectAll}
        onDeselectAll={handleDeselectAll}
        onDeleteSelected={handleBulkDeleteClick}
        allSelected={sortedBookmarks.length > 0 && selectedIds.size === sortedBookmarks.length}
      />

      {/* Sort Dropdown */}
      <SortControls
        value={sortOption}
        onChange={setSortOption}
        isOpen={showSort}
        onClose={() => setShowSort(false)}
        triggerRef={sortButtonRef as React.RefObject<HTMLButtonElement>}
      />

      <main 
        style={{
          maxWidth: 'min(1200px, 90vw)',
          margin: '0 auto',
          padding: 'clamp(24px, 5vw, 48px) clamp(16px, 3vw, 24px)'
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 'clamp(24px, 4vw, 32px)' }}>
          <h2
            style={{ 
              fontSize: 'clamp(24px, 4vw, 32px)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: '8px'
            }}
          >
            My Bookmarks
          </h2>
          <p
            style={{ 
              fontSize: 'clamp(14px, 2vw, 15px)',
              color: 'var(--color-text-tertiary)'
            }}
          >
            {bookmarks.length} bookmark{bookmarks.length !== 1 ? 's' : ''} saved
          </p>
        </div>

        {/* Bookmarks List */}
        {bookmarksLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin" style={{ color: 'var(--color-accent-blue)' }} />
          </div>
        ) : sortedBookmarks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <BookmarkX className="w-16 h-16 mb-4" style={{ color: 'var(--color-text-tertiary)', opacity: 0.3 }} />
            <h3
              style={{
                fontSize: 'clamp(18px, 3vw, 20px)',
                fontWeight: 500,
                color: 'var(--color-text-primary)',
                marginBottom: '8px'
              }}
            >
              {searchQuery
                ? 'No bookmarks found'
                : bookmarks.length === 0
                ? 'No bookmarks yet'
                : 'No matching bookmarks'}
            </h3>
            <p style={{ 
              fontSize: 'clamp(14px, 2vw, 15px)',
              color: 'var(--color-text-tertiary)' 
            }}>
              {searchQuery
                ? 'Try a different search term'
                : 'Click the + button to add your first bookmark'}
            </p>
          </div>
        ) : shouldGroup && groupedBookmarks ? (
          // Grouped view for date sorting
          <div>
            {sortedGroupKeys.map((groupKey, groupIndex) => (
              <div key={groupKey}>
                {/* Group Header - Sticky */}
                <div
                  className="sticky"
                  style={{
                    top: '72px',
                    backgroundColor: 'var(--color-bg-primary)',
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    color: 'var(--color-text-tertiary)',
                    borderBottom: '1px solid var(--color-border-subtle)',
                    paddingTop: groupIndex === 0 ? 'clamp(12px, 2vw, 16px)' : 'clamp(24px, 4vw, 32px)',
                    paddingBottom: 'clamp(12px, 2vw, 16px)',
                    zIndex: 10,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                  }}
                >
                  {getGroupLabel(groupKey)}
                </div>
                
                {/* Bookmarks in this group */}
                {groupedBookmarks[groupKey].map((bookmark: Bookmark) => (
                  <BookmarkCard
                    key={bookmark.id}
                    bookmark={bookmark}
                    onDelete={handleDeleteClick}
                    onEdit={handleEditClick}
                    selected={selectedIds.has(bookmark.id)}
                    onToggleSelect={handleToggleSelect}
                  />
                ))}
              </div>
            ))}
          </div>
        ) : (
          // Flat view for alphabetical sorting
          <div>
            {sortedBookmarks.map((bookmark) => (
              <BookmarkCard
                key={bookmark.id}
                bookmark={bookmark}
                onDelete={handleDeleteClick}                onEdit={handleEditClick}                selected={selectedIds.has(bookmark.id)}
                onToggleSelect={handleToggleSelect}
              />
            ))}
          </div>
        )}
      </main>

      {/* FAB */}
      <FloatingActionButton onClick={() => setShowModal(true)} />

      {/* Add Bookmark Modal */}
      <AddBookmarkModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onAdd={addBookmark}
      />

      {/* Edit Bookmark Modal */}
      <EditBookmarkModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onUpdate={handleUpdateBookmark}
        bookmark={bookmarkToEdit}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleConfirmDelete}
        title={bookmarkToDelete?.title}
        count={bulkDeleteCount}
      />
    </div>
  )
}
