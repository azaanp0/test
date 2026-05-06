import { useState, useEffect } from 'react'
import type { Order } from '@/types'

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/orders')
      if (res.ok) setOrders(await res.json())
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])
  return { orders, loading, refetch: load }
}

export function useOrderTracking(orderNumber: string) {
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const track = async (num?: string) => {
    const n = num ?? orderNumber
    if (!n) return
    setLoading(true); setError('')
    try {
      const res = await fetch(`/api/orders/track?orderNumber=${encodeURIComponent(n)}`)
      if (!res.ok) { setError('الطلب غير موجود'); return }
      setOrder(await res.json())
    } catch { setError('حدث خطأ في الاتصال') }
    finally { setLoading(false) }
  }

  return { order, loading, error, track }
}
