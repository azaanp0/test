import { useState, useEffect } from 'react'
import type { Notification } from '@/types'

export function useNotifications(enabled = false) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/user/notifications')
      if (res.ok) setNotifications(await res.json())
    } finally { setLoading(false) }
  }

  const markAllRead = async () => {
    await fetch('/api/user/notifications', { method: 'PATCH' })
    setNotifications(n => n.map(i => ({ ...i, isRead: true })))
  }

  useEffect(() => {
    if (enabled) load()
  }, [enabled])

  const unreadCount = notifications.filter(n => !n.isRead).length

  return { notifications, loading, unreadCount, markAllRead, refetch: load }
}
