'use client'
import { useEffect, useState } from 'react'
import { formatDate } from '@/lib/utils'
import StarRating from '@/components/ui/StarRating'
import toast from 'react-hot-toast'

interface AdminReview {
  id: string
  rating: number
  titleAr?: string | null
  bodyAr?: string | null
  isApproved: boolean
  createdAt: string
  product: { nameAr: string; slug: string }
  user: { name?: string | null; email?: string | null }
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<AdminReview[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending'>('pending')

  const load = async () => {
    setLoading(true)
    const res = await fetch(`/api/admin/reviews?pending=${filter === 'pending'}`)
    if (res.ok) setReviews(await res.json())
    setLoading(false)
  }

  useEffect(() => { load() }, [filter])

  const approve = async (id: string) => {
    await fetch('/api/admin/reviews', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, isApproved: true }),
    })
    toast.success('تم قبول التقييم')
    load()
  }

  const reject = async (id: string) => {
    await fetch(`/api/admin/reviews?id=${id}`, { method: 'DELETE' })
    toast.success('تم حذف التقييم')
    load()
  }

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">MODERATION</p>
          <h1 className="text-2xl font-medium text-white/80">التقييمات</h1>
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        {[{ key: 'pending', label: 'قيد الانتظار' }, { key: 'all', label: 'الكل' }].map(f => (
          <button key={f.key} onClick={() => setFilter(f.key as 'all' | 'pending')}
            className={`px-4 py-2 text-xs border tracking-widest transition-all ${filter === f.key ? 'border-gold bg-gold/10 text-gold' : 'border-gold/15 text-white/30 hover:border-gold/40'}`}>
            {f.label}
          </button>
        ))}
        <span className="text-xs text-white/20 flex items-center mr-auto">{reviews.length} تقييم</span>
      </div>

      <div className="space-y-3">
        {loading ? Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton h-24 rounded-none" />
        )) : reviews.length === 0 ? (
          <div className="text-center py-16 border border-gold/10">
            <p className="text-white/25 text-sm">
              {filter === 'pending' ? 'لا توجد تقييمات قيد الانتظار' : 'لا توجد تقييمات'}
            </p>
          </div>
        ) : reviews.map(review => (
          <div key={review.id} className="border border-gold/10 p-5 hover:border-gold/20 transition-all">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <StarRating rating={review.rating} size="sm" />
                  <span className="text-xs text-gold/70">{review.product.nameAr}</span>
                  <span className="text-xs text-white/30">بواسطة: {review.user.name ?? review.user.email ?? 'مجهول'}</span>
                  <span className="text-xs text-white/20">{formatDate(review.createdAt)}</span>
                </div>
                {review.titleAr && <p className="text-sm font-medium text-white/80 mb-1">{review.titleAr}</p>}
                {review.bodyAr && <p className="text-sm text-white/50 line-clamp-2">{review.bodyAr}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {!review.isApproved && (
                  <button onClick={() => approve(review.id)}
                    className="text-[10px] text-green-400 border border-green-500/30 px-3 py-1.5 hover:bg-green-500 hover:text-dark transition-all tracking-widest">
                    قبول
                  </button>
                )}
                {review.isApproved && (
                  <span className="text-[10px] border border-green-500/20 text-green-400 px-3 py-1.5">مقبول</span>
                )}
                <button onClick={() => reject(review.id)}
                  className="text-[10px] text-red-400/60 hover:text-red-400 border border-red-500/10 px-3 py-1.5 hover:border-red-500/30 transition-all">
                  حذف
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
