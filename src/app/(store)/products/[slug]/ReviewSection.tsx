'use client'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import StarRating from '@/components/ui/StarRating'
import ReviewForm from '@/components/product/ReviewForm'
import { formatDate } from '@/lib/utils'
import type { Review } from '@/types'

interface ReviewSectionProps {
  reviews: Review[]
  avgRating: number
  productSlug: string
}

export default function ReviewSection({ reviews: initial, avgRating, productSlug }: ReviewSectionProps) {
  const { data: session } = useSession()
  const [reviews, setReviews] = useState<Review[]>(initial)
  const [showForm, setShowForm] = useState(false)

  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    pct: reviews.length > 0 ? (reviews.filter(r => r.rating === star).length / reviews.length) * 100 : 0,
  }))

  return (
    <div className="mt-16 pt-12 border-t border-gold/10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Summary */}
        <div className="text-center border border-gold/15 p-8">
          <div className="font-serif text-6xl italic text-gold mb-2">{avgRating.toFixed(1)}</div>
          <StarRating rating={avgRating} size="lg" className="justify-center mb-2" />
          <p className="text-xs text-white/30 tracking-wide">{reviews.length} تقييم</p>
          <div className="mt-6 space-y-2">
            {ratingDistribution.map(r => (
              <div key={r.star} className="flex items-center gap-2 text-xs">
                <span className="text-white/30 w-3">{r.star}</span>
                <div className="flex-1 h-1 bg-dark-100 overflow-hidden">
                  <div className="h-full bg-gold transition-all duration-500" style={{ width: `${r.pct}%` }} />
                </div>
                <span className="text-white/20 w-4 text-left">{r.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Add review */}
        <div className="md:col-span-2">
          {session ? (
            showForm ? (
              <ReviewForm
                productSlug={productSlug}
                onSuccess={() => {
                  setShowForm(false)
                  // reload reviews from server
                  fetch(`/api/products/${productSlug}/reviews`)
                    .then(r => r.json())
                    .then(d => setReviews(d.reviews ?? []))
                }}
              />
            ) : (
              <div className="border border-gold/15 p-6 text-center">
                <p className="text-sm text-white/50 mb-4">شاركي تجربتكِ مع هذا المنتج</p>
                <button
                  onClick={() => setShowForm(true)}
                  className="px-6 py-2.5 border border-gold/30 text-gold text-xs tracking-widest hover:bg-gold hover:text-dark transition-all"
                >
                  أضيفي تقييمكِ
                </button>
              </div>
            )
          ) : (
            <div className="border border-gold/15 p-6 text-center">
              <p className="text-sm text-white/40 mb-3">سجلي الدخول لإضافة تقييمكِ</p>
              <a href={`/login?redirect=/products/${productSlug}`}
                className="text-xs text-gold border border-gold/30 px-4 py-2 hover:bg-gold hover:text-dark transition-all tracking-widest">
                تسجيل الدخول
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Reviews list */}
      {reviews.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-sm tracking-widest text-white/50">
            جميع التقييمات ({reviews.length})
          </h3>
          {reviews.map(review => (
            <div key={review.id} className="border-b border-gold/8 pb-6 last:border-0">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gold/10 border border-gold/20 flex items-center justify-center text-xs text-gold">
                    {review.user?.name?.charAt(0) ?? '؟'}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white/70">{review.user?.name ?? 'عميل'}</p>
                    <StarRating rating={review.rating} size="sm" className="mt-0.5" />
                  </div>
                </div>
                <span className="text-xs text-white/20">{formatDate(review.createdAt)}</span>
              </div>
              {review.titleAr && (
                <p className="text-sm font-medium text-white/70 mb-1">{review.titleAr}</p>
              )}
              {review.bodyAr && (
                <p className="text-sm text-white/40 leading-relaxed">{review.bodyAr}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
