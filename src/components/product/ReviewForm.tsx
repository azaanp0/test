'use client'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import StarRating from '@/components/ui/StarRating'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

interface ReviewFormProps {
  productSlug: string
  onSuccess?: () => void
}

export default function ReviewForm({ productSlug, onSuccess }: ReviewFormProps) {
  const { data: session } = useSession()
  const [rating, setRating] = useState(0)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  if (!session) {
    return (
      <div className="border border-gold/10 p-5 text-center">
        <p className="text-sm text-white/40 mb-3">سجلي الدخول لإضافة تقييمكِ</p>
        <Link href={`/login?redirect=/products/${productSlug}`} className="text-xs text-gold border border-gold/30 px-4 py-2 hover:bg-gold hover:text-dark transition-all tracking-widest">
          تسجيل الدخول
        </Link>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="border border-green-500/20 bg-green-500/5 p-5 text-center">
        <p className="text-sm text-green-400">✓ تم إرسال تقييمكِ بنجاح، شكراً لكِ!</p>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) { toast.error('يرجى اختيار التقييم'); return }
    setSubmitting(true)
    try {
      const res = await fetch(`/api/products/${productSlug}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, titleAr: title, bodyAr: body }),
      })
      if (!res.ok) throw new Error((await res.json()).error)
      setSubmitted(true)
      onSuccess?.()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'حدث خطأ، حاولي مرة أخرى')
    } finally { setSubmitting(false) }
  }

  return (
    <form onSubmit={handleSubmit} className="border border-gold/15 p-5 space-y-4">
      <p className="text-sm font-medium text-white/70 mb-2">أضيفي تقييمكِ</p>

      <div>
        <p className="text-xs text-white/40 mb-2 tracking-wide">التقييم *</p>
        <StarRating rating={rating} size="lg" interactive onChange={setRating} />
      </div>

      <div>
        <label className="block text-xs tracking-widest text-gold/80 mb-2">عنوان التقييم (اختياري)</label>
        <input value={title} onChange={e => setTitle(e.target.value)}
          className="input-luxury w-full" placeholder="ملخص رأيكِ" />
      </div>

      <div>
        <label className="block text-xs tracking-widest text-gold/80 mb-2">تجربتكِ مع المنتج</label>
        <textarea value={body} onChange={e => setBody(e.target.value)} rows={4}
          className="input-luxury w-full resize-none" placeholder="شاركي تجربتكِ مع هذا المنتج..." />
      </div>

      <Button type="submit" variant="outline" size="md" loading={submitting}>
        إرسال التقييم
      </Button>
    </form>
  )
}
