'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Bookmark } from '@/types/database.types'
import { useToast } from './useToast'
import { isValidUrl, fetchPageTitle } from '@/lib/utils'

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [userId, setUserId] = useState<string | null>(null)
  const { showSuccess, showError } = useToast()
  const supabase = createClient()

  // Get user ID on mount
  useEffect(() => {
    async function getUserId() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) setUserId(user.id)
    }
    getUserId()
  }, [])

  // Fetch bookmarks
  useEffect(() => {
    if (userId) {
      fetchBookmarks()
    }
  }, [userId])

  // Subscribe to realtime changes
  useEffect(() => {
    if (!userId) return

    const channel = supabase
      .channel('bookmarks-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          console.log('Real-time event:', payload.eventType, payload)
          
          if (payload.eventType === 'INSERT') {
            const newBookmark = payload.new as Bookmark
            setBookmarks((current) => {
              // Check if bookmark already exists (avoid duplicates)
              if (current.some(b => b.id === newBookmark.id)) {
                return current
              }
              return [newBookmark, ...current]
            })
          } else if (payload.eventType === 'DELETE') {
            setBookmarks((current) => 
              current.filter((bookmark) => bookmark.id !== payload.old.id)
            )
          } else if (payload.eventType === 'UPDATE') {
            setBookmarks((current) =>
              current.map((bookmark) =>
                bookmark.id === payload.new.id ? (payload.new as Bookmark) : bookmark
              )
            )
          }
        }
      )
      .subscribe()

    return () => {
      channel.unsubscribe()
    }
  }, [userId])

  async function fetchBookmarks() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('bookmarks')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setBookmarks(data || [])
    } catch (err: any) {
      setError(err.message)
      showError('Failed to fetch bookmarks')
    } finally {
      setLoading(false)
    }
  }

  async function addBookmark(url: string, title?: string) {
    try {
      // Validate URL
      if (!isValidUrl(url)) {
        showError('Invalid URL')
        return false
      }

      // Auto-fetch title if not provided
      let finalTitle = title
      if (!finalTitle) {
        finalTitle = await fetchPageTitle(url)
      }

      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      // Insert and immediately get the new bookmark back
      const { data, error } = await supabase
        .from('bookmarks')
        .insert({
          url,
          title: finalTitle,
          user_id: user.id,
        })
        .select()
        .single()

      if (error) throw error
      
      // Optimistically add to local state immediately
      if (data) {
        setBookmarks((current) => [data, ...current])
      }
      
      showSuccess('Bookmark added successfully')
      return true
    } catch (err: any) {
      showError(err.message || 'Failed to add bookmark')
      return false
    }
  }

  async function deleteBookmark(id: string) {
    try {
      // Optimistically remove from local state
      setBookmarks((current) => current.filter((b) => b.id !== id))
      
      const { error } = await supabase.from('bookmarks').delete().eq('id', id)

      if (error) {
        // Revert on error by refetching
        fetchBookmarks()
        throw error
      }
      
      showSuccess('Bookmark deleted')
      return true
    } catch (err: any) {
      showError(err.message || 'Failed to delete bookmark')
      return false
    }
  }

  async function updateBookmark(id: string, url: string, title: string) {
    try {
      // Validate URL
      if (!isValidUrl(url)) {
        showError('Invalid URL')
        return false
      }

      if (!title.trim()) {
        showError('Title is required')
        return false
      }

      // Update in database
      const { data, error } = await supabase
        .from('bookmarks')
        .update({ url, title })
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      // Optimistically update local state
      if (data) {
        setBookmarks((current) =>
          current.map((b) => (b.id === id ? data : b))
        )
      }

      showSuccess('Bookmark updated successfully')
      return true
    } catch (err: any) {
      showError(err.message || 'Failed to update bookmark')
      return false
    }
  }

  async function deleteMultiple(ids: string[]) {
    try {
      // Optimistically remove from local state
      setBookmarks((current) => current.filter((b) => !ids.includes(b.id)))
      
      const { error } = await supabase.from('bookmarks').delete().in('id', ids)

      if (error) {
        // Revert on error by refetching
        fetchBookmarks()
        throw error
      }
      
      showSuccess(`${ids.length} bookmark(s) deleted`)
      return true
    } catch (err: any) {
      showError(err.message || 'Failed to delete bookmarks')
      return false
    }
  }

  return {
    bookmarks,
    loading,
    error,
    addBookmark,
    updateBookmark,
    deleteBookmark,
    deleteMultiple,
    fetchBookmarks,
  }
}
