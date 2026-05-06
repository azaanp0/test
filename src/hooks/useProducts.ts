import { useState, useEffect, useCallback } from 'react'
import type { Product, ProductFilters, PaginatedResponse } from '@/types'
import { buildSearchParams } from '@/lib/utils'

export function useProducts(filters: ProductFilters = {}) {
  const [data, setData] = useState<PaginatedResponse<Product>>({ items: [], total: 0, page: 1, limit: 12, totalPages: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetch_ = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const q = buildSearchParams(filters as Record<string, string | number | boolean | undefined | null>)
      const res = await fetch(`/api/products?${q}`)
      if (!res.ok) throw new Error('Failed to fetch products')
      const json = await res.json()
      setData(json)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في جلب المنتجات')
    } finally {
      setLoading(false)
    }
  }, [JSON.stringify(filters)])

  useEffect(() => { fetch_() }, [fetch_])

  return { ...data, loading, error, refetch: fetch_ }
}

export function useProduct(slug: string) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    fetch(`/api/products/${slug}`)
      .then(r => { if (!r.ok) throw new Error('Not found'); return r.json() })
      .then(setProduct)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  return { product, loading, error }
}
