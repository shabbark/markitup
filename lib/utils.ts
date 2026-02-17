import { formatDistanceToNow, isToday, isYesterday, differenceInDays, differenceInMonths, isSameMonth, isSameYear, format } from 'date-fns'

export interface Bookmark {
  id: string
  url: string
  title: string
  created_at: string
  user_id: string
}

export type TimeGroup = 'today' | 'yesterday' | 'thisWeek' | 'thisMonth' | 'lastMonth' | 'earlier' | string

export interface GroupedBookmarks {
  [key: string]: Bookmark[]
}

// URL validation
export function isValidUrl(url: string): boolean {
  try {
    const urlObj = new URL(url)
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:'
  } catch {
    return false
  }
}

// Fetch page title from URL
export async function fetchPageTitle(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    })
    
    if (!response.ok) {
      return 'Untitled'
    }

    const html = await response.text()
    const match = html.match(/<title[^>]*>([^<]+)<\/title>/i)
    return match && match[1] ? match[1].trim() : 'Untitled'
  } catch {
    return 'Untitled'
  }
}

// Format date
export function formatDate(date: string): string {
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true })
  } catch {
    return 'Unknown date'
  }
}

// Copy to clipboard
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

// Export to JSON
export function exportToJSON(data: any[], filename: string): void {
  const jsonString = JSON.stringify(data, null, 2)
  const blob = new Blob([jsonString], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

// Time-based grouping utilities

export function determineTimeGroup(date: Date, now: Date = new Date()): string {
  if (isToday(date)) return 'today'
  if (isYesterday(date)) return 'yesterday'
  
  const daysDiff = differenceInDays(now, date)
  if (daysDiff < 7) return 'thisWeek'
  
  if (isSameMonth(date, now)) return 'thisMonth'
  
  const monthsDiff = differenceInMonths(now, date)
  if (monthsDiff === 1) return 'lastMonth'
  
  if (monthsDiff < 12 && isSameYear(date, now)) {
    return format(date, 'yyyy-MM') // e.g., "2024-01"
  }
  
  if (monthsDiff < 12) {
    return format(date, 'yyyy-MM') // e.g., "2023-12"
  }
  
  return 'earlier'
}

export function getGroupLabel(groupKey: string): string {
  switch(groupKey) {
    case 'today': return 'TODAY'
    case 'yesterday': return 'YESTERDAY'
    case 'thisWeek': return 'THIS WEEK'
    case 'thisMonth': return 'THIS MONTH'
    case 'lastMonth': return 'LAST MONTH'
    case 'earlier': return 'EARLIER'
    default: {
      // For month keys like "2024-01" or "2023-12"
      try {
        const date = new Date(groupKey + '-01')
        const isCurrentYear = date.getFullYear() === new Date().getFullYear()
        if (isCurrentYear) {
          return format(date, 'MMMM').toUpperCase() // "JANUARY"
        } else {
          return format(date, 'MMMM yyyy').toUpperCase() // "JANUARY 2024"
        }
      } catch {
        return groupKey.toUpperCase()
      }
    }
  }
}

export function groupBookmarksByTime(bookmarks: Bookmark[]): GroupedBookmarks {
  const now = new Date()
  const grouped: GroupedBookmarks = {}
  
  bookmarks.forEach(bookmark => {
    const createdDate = new Date(bookmark.created_at)
    const groupKey = determineTimeGroup(createdDate, now)
    
    if (!grouped[groupKey]) {
      grouped[groupKey] = []
    }
    grouped[groupKey].push(bookmark)
  })
  
  return grouped
}

export function sortGroupKeys(keys: string[]): string[] {
  const order = ['today', 'yesterday', 'thisWeek', 'thisMonth', 'lastMonth']
  
  return keys.sort((a, b) => {
    const aIndex = order.indexOf(a)
    const bIndex = order.indexOf(b)
    
    // Both are in predefined order
    if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex
    
    // a is predefined, b is not (a comes first)
    if (aIndex !== -1) return -1
    
    // b is predefined, a is not (b comes first)
    if (bIndex !== -1) return 1
    
    // Both are month keys (yyyy-MM format) - sort descending
    if (a === 'earlier') return 1
    if (b === 'earlier') return -1
    
    return b.localeCompare(a) // Reverse alphabetical for dates
  })
}
