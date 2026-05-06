'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function CountdownBanner() {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })

  useEffect(() => {
    const target = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    const update = () => {
      const diff = target.getTime() - Date.now()
      if (diff <= 0) return
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    update()
    const t = setInterval(update, 1000)
    return () => clearInterval(t)
  }, [])

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section className="relative py-24 overflow-hidden bg-dark-100">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.06),transparent_60%)]" />
      <div className="relative z-10 text-center max-w-[1440px] mx-auto px-6">
        <p className="text-[11px] tracking-[8px] text-gold mb-4">✦ عرض محدود ✦</p>
        <h2 className="font-serif text-5xl md:text-8xl font-light italic text-white mb-3">Summer Sale</h2>
        <p className="text-lg text-gold/80 mb-10 tracking-widest">خصم يصل إلى ٤٠٪ على مجموعة الصيف</p>

        {/* Countdown */}
        <div className="flex items-center justify-center gap-4 md:gap-8 mb-12">
          {[
            { val: pad(time.d), label: 'يوم' },
            { val: pad(time.h), label: 'ساعة' },
            { val: pad(time.m), label: 'دقيقة' },
            { val: pad(time.s), label: 'ثانية' },
          ].map((item, i) => (
            <div key={item.label} className="flex items-center">
              <div className="text-center">
                <div className="font-serif text-4xl md:text-6xl font-light text-gold leading-none mb-2">{item.val}</div>
                <div className="text-[10px] tracking-[3px] text-white/40">{item.label}</div>
              </div>
              {i < 3 && <span className="text-gold/30 text-3xl mx-2 md:mx-4 pb-4">:</span>}
            </div>
          ))}
        </div>

        <Link href="/sale" className="inline-block px-12 py-4 bg-gold text-dark text-sm tracking-widest font-medium hover:bg-gold/90 transition-all btn-luxury">
          تسوقي العروض الآن
        </Link>
      </div>
    </section>
  )
}
