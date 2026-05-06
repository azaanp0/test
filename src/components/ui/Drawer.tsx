'use client'
import { useEffect } from 'react'
import { cn } from '@/lib/utils'

interface DrawerProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  side?: 'right' | 'left'
  width?: string
  title?: string
}

export default function Drawer({ isOpen, onClose, children, side = 'left', width = 'w-[420px] max-w-full', title }: DrawerProps) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn('fixed inset-0 bg-black/70 backdrop-blur-sm z-[4000] transition-opacity duration-300',
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
      />
      {/* Drawer panel */}
      <div
        className={cn(
          'fixed top-0 bottom-0 z-[5000] bg-dark-50 border-gold/15 flex flex-col transition-transform duration-400 ease-luxury',
          width,
          side === 'left' ? 'right-0 border-l' : 'left-0 border-r',
          isOpen
            ? 'translate-x-0'
            : side === 'left' ? 'translate-x-full' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold/10 flex-shrink-0">
          {title && <h2 className="font-serif text-xl text-white/90 italic">{title}</h2>}
          <button
            onClick={onClose}
            className="mr-auto w-9 h-9 flex items-center justify-center border border-gold/30 text-gold hover:bg-gold hover:text-dark transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </>
  )
}
