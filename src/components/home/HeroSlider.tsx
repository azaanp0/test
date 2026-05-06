'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import type { Banner } from '@/types'

interface HeroSliderProps {
  banners: Banner[]
}

export default function HeroSlider({ banners }: HeroSliderProps) {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  const slides = banners.length > 0 ? banners : [
    {
      id: 'default',
      titleAr: 'مجموعة سحر الفاخرة',
      subtitleAr: 'اكتشفي عالم الأناقة العربية',
      image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=1600&auto=format&fit=crop',
      link: '/categories/otour',
      buttonText: 'تسوقي الآن',
      placement: 'HERO',
      sortOrder: 0,
      isActive: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'default2',
      titleAr: 'عطور حصرية',
      subtitleAr: 'من أرقى دور العطور العالمية',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600&auto=format&fit=crop',
      link: '/new',
      buttonText: 'اكتشفي الجديد',
      placement: 'HERO',
      sortOrder: 1,
      isActive: true,
      createdAt: new Date().toISOString(),
    },
  ]

  const next = useCallback(() => {
    if (animating) return
    setAnimating(true)
    setCurrent(c => (c + 1) % slides.length)
    setTimeout(() => setAnimating(false), 800)
  }, [animating, slides.length])

  const prev = useCallback(() => {
    if (animating) return
    setAnimating(true)
    setCurrent(c => (c - 1 + slides.length) % slides.length)
    setTimeout(() => setAnimating(false), 800)
  }, [animating, slides.length])

  useEffect(() => {
    if (slides.length <= 1) return
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
  }, [next, slides.length])

  const slide = slides[current]

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden bg-dark">
      {/* Background image */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${animating ? 'opacity-0' : 'opacity-100'}`}>
        <Image
          src={slide.image}
          alt={slide.titleAr ?? ''}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-dark via-dark/60 to-dark/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
      </div>

      {/* Decorative circles */}
      <div className="hero-circle" style={{ width: 600, height: 600, opacity: 0.04 }} />
      <div className="hero-circle" style={{ width: 900, height: 900, opacity: 0.02, animationDirection: 'reverse', animationDuration: '60s' }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full max-w-[1440px] mx-auto px-8 md:px-16 pt-20">
        <div className={`max-w-xl transition-all duration-700 ${animating ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'}`}>
          <p className="text-[11px] tracking-[8px] text-gold uppercase mb-6 animate-fade-up">LUXURY BEAUTY · ARABIC HERITAGE</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light italic text-white leading-none mb-4 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            {slide.titleAr}
          </h1>
          {slide.subtitleAr && (
            <p className="text-lg md:text-2xl font-light text-gold/80 mb-6 tracking-wider animate-fade-up" style={{ animationDelay: '0.2s' }}>
              {slide.subtitleAr}
            </p>
          )}
          <div className="h-px w-24 bg-gold mb-8 animate-fade-up" style={{ animationDelay: '0.3s' }} />
          {slide.link && (
            <div className="flex items-center gap-4 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <Link href={slide.link}>
                <Button variant="primary" size="xl">{slide.buttonText ?? 'تسوقي الآن'}</Button>
              </Link>
              <Link href="/new">
                <Button variant="ghost" size="xl">المجموعة الجديدة</Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      {slides.length > 1 && (
        <>
          <button onClick={prev}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-dark transition-all duration-300 z-20">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" d="M9 18l6-6-6-6"/></svg>
          </button>
          <button onClick={next}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-dark transition-all duration-300 z-20">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" d="M15 18l-6-6 6-6"/></svg>
          </button>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className={`h-px transition-all duration-300 ${i === current ? 'w-8 bg-gold' : 'w-4 bg-white/30'}`} />
            ))}
          </div>
        </>
      )}

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 z-20">
        <span className="text-[10px] tracking-[4px] text-white/30 rotate-90 origin-center mb-4" style={{ writingMode: 'vertical-lr' }}>اكتشفي</span>
        <div className="w-px h-14 bg-gradient-to-b from-gold to-transparent animate-float" />
      </div>
    </section>
  )
}
