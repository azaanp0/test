'use client'
import { useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useNotifications } from '@/hooks/useNotifications'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'

export default function NotificationsPage() {
  const { status } = useSession()
  const router = useRouter()
  const { notifications, loading, unreadCount, markAllRead } = useNotifications(true)

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
  }, [status, router])

  const typeIcon: Record<string, string> = {
    ORDER: '◻',
    PROMO: '◈',
    INFO: '◉',
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-6 md:px-12 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={() => router.push('/account')} className="text-white/40 hover:text-gold transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>
            <h1 className="font-serif text-3xl italic text-gold">
              الإشعارات
              {unreadCount > 0 && (
                <span className="mr-3 text-base non-italic bg-gold text-dark px-2 py-0.5 text-xs font-bold not-italic">
                  {unreadCount}
                </span>
              )}
            </h1>
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-xs text-white/30 hover:text-gold transition-colors">
              تحديد الكل كمقروء
            </button>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1,2,3].map(i => <div key={i} className="skeleton h-16 rounded-none" />)}
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-16 border border-gold/10">
            <div className="text-3xl mb-4 text-white/10">◉</div>
            <p className="text-white/30 text-sm">لا توجد إشعارات</p>
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map(n => (
              <div key={n.id}
                className={`flex gap-4 p-4 border transition-all ${!n.isRead ? 'border-gold/20 bg-gold/3 hover:border-gold/35' : 'border-gold/8 hover:border-gold/15'}`}
              >
                <span className={`text-base shrink-0 mt-0.5 ${!n.isRead ? 'text-gold' : 'text-white/20'}`}>
                  {typeIcon[n.type] ?? '◉'}
                </span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm mb-0.5 ${!n.isRead ? 'text-white/80 font-medium' : 'text-white/40'}`}>
                    {n.titleAr}
                  </p>
                  {n.bodyAr && <p className="text-xs text-white/30 leading-relaxed">{n.bodyAr}</p>}
                  <div className="flex items-center gap-3 mt-2">
                    <p className="text-[10px] text-white/20">
                      {formatDate(n.createdAt, { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' })}
                    </p>
                    {n.link && (
                      <Link href={n.link} className="text-[10px] text-gold/60 hover:text-gold transition-colors border-b border-gold/20">
                        عرض التفاصيل
                      </Link>
                    )}
                  </div>
                </div>
                {!n.isRead && (
                  <div className="w-2 h-2 bg-gold rounded-full shrink-0 mt-2" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
