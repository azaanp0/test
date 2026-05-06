import { useState, useEffect } from 'react'
import type { Category } from '@/types'

export function useCategories(options: { featured?: boolean; withCount?: boolean } = {}) {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams()
    if (options.featured) params.set('featured', 'true')
    if (options.withCount) params.set('withCount', 'true')

    fetch(`/api/categories?${params}`)
      .then(r => r.json())
      .then(setCategories)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [options.featured, options.withCount])

  return { categories, loading }
}
