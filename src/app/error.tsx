'use client'
import { useEffect } from 'react'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => { console.error(error) }, [error])

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-center px-6">
      <p className="font-serif text-7xl font-light italic text-gold/10 mb-4">!</p>
      <h2 className="font-serif text-3xl italic text-white/70 mb-3">حدث خطأ</h2>
      <p className="text-sm text-white/30 mb-8">عذراً، حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.</p>
      <div className="flex gap-4">
        <button onClick={reset}
          className="px-6 py-3 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors">
          حاولي مرة أخرى
        </button>
        <a href="/" className="px-6 py-3 border border-gold/30 text-gold text-xs tracking-widest hover:bg-gold/5 transition-colors">
          الرئيسية
        </a>
      </div>
    </div>
  )
}
