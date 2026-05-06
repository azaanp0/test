'use client'
import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { formatPrice, formatDate, getOrderStatusLabel, getOrderStatusColor } from '@/lib/utils'
import type { Order, Address, Notification } from '@/types'

type Tab = 'overview' | 'orders' | 'addresses' | 'wishlist' | 'notifications' | 'settings'

export default function AccountPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [tab, setTab] = useState<Tab>('overview')
  const [orders, setOrders] = useState<Order[]>([])
  const [addresses, setAddresses] = useState<Address[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login?redirect=/account')
  }, [status, router])

  useEffect(() => {
    if (!session) return
    const load = async () => {
      setLoading(true)
      try {
        const [oRes, aRes, nRes] = await Promise.all([
          fetch('/api/orders'),
          fetch('/api/user/addresses'),
          fetch('/api/user/notifications'),
        ])
        if (oRes.ok) setOrders(await oRes.json())
        if (aRes.ok) setAddresses(await aRes.json())
        if (nRes.ok) setNotifications(await nRes.json())
      } finally { setLoading(false) }
    }
    load()
  }, [session])

  if (status === 'loading' || !session) return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="w-8 h-8 border border-gold/30 border-t-gold rounded-full animate-spin" />
    </div>
  )

  const unreadCount = notifications.filter(n => !n.isRead).length

  const TABS: { id: Tab; label: string; icon: string }[] = [
    { id: 'overview', label: 'نظرة عامة', icon: '◈' },
    { id: 'orders', label: 'طلباتي', icon: '◻' },
    { id: 'addresses', label: 'العناوين', icon: '◎' },
    { id: 'wishlist', label: 'المفضلة', icon: '◇' },
    { id: 'notifications', label: 'الإشعارات', icon: '◉' },
    { id: 'settings', label: 'الإعدادات', icon: '◐' },
  ]

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 h-fit">
            {/* User card */}
            <div className="border border-gold/15 p-6 mb-4 text-center">
              <div className="w-16 h-16 bg-gold/10 border-2 border-gold/30 rounded-full flex items-center justify-center text-2xl text-gold mx-auto mb-3">
                {session.user.name?.charAt(0) ?? '؟'}
              </div>
              <p className="font-medium text-white/80">{session.user.name}</p>
              <p className="text-xs text-white/30 mt-1">{session.user.email}</p>
              {session.user.role !== 'CUSTOMER' && (
                <Link href="/admin" className="mt-3 inline-block text-[10px] tracking-widest text-gold border border-gold/30 px-3 py-1 hover:bg-gold hover:text-dark transition-all">
                  لوحة التحكم
                </Link>
              )}
            </div>
            {/* Nav */}
            <nav className="border border-gold/15 overflow-hidden">
              {TABS.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className={`admin-nav-item w-full border-b border-gold/8 last:border-0 ${tab === t.id ? 'active' : ''}`}>
                  <span className="text-gold/40">{t.icon}</span>
                  <span>{t.label}</span>
                  {t.id === 'notifications' && unreadCount > 0 && (
                    <span className="mr-auto bg-gold text-dark text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{unreadCount}</span>
                  )}
                  {t.id === 'orders' && <span className="mr-auto text-xs text-white/20">{orders.length}</span>}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main */}
          <main>
            {/* Overview */}
            {tab === 'overview' && (
              <div>
                <h1 className="font-serif text-3xl italic text-gold mb-8">مرحباً، {session.user.name?.split(' ')[0]} ✦</h1>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: 'إجمالي الطلبات', value: orders.length, icon: '◻' },
                    { label: 'الطلبات المنتهية', value: orders.filter(o => o.status === 'DELIVERED').length, icon: '✓' },
                    { label: 'إجمالي الإنفاق', value: formatPrice(orders.reduce((s, o) => s + o.total, 0)), icon: '◈' },
                    { label: 'إشعارات جديدة', value: unreadCount, icon: '◉' },
                  ].map(s => (
                    <div key={s.label} className="border border-gold/15 p-4">
                      <p className="text-xl text-gold font-bold mb-1">{s.value}</p>
                      <p className="text-xs text-white/40">{s.label}</p>
                    </div>
                  ))}
                </div>
                {/* Recent orders */}
                <div>
                  <h2 className="text-sm tracking-widest text-white/50 mb-4">آخر الطلبات</h2>
                  {orders.slice(0, 3).map(order => (
                    <div key={order.id} className="border border-gold/10 p-4 mb-3 hover:border-gold/30 transition-all cursor-pointer" onClick={() => setTab('orders')}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gold tracking-widest">#{order.orderNumber}</span>
                        <span className={`text-[10px] tracking-widest border px-2 py-0.5 ${getOrderStatusColor(order.status)}`}>{getOrderStatusLabel(order.status)}</span>
                      </div>
                      <div className="flex justify-between mt-2">
                        <span className="text-xs text-white/30">{formatDate(order.createdAt)}</span>
                        <span className="text-sm font-bold text-gold">{formatPrice(order.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Orders */}
            {tab === 'orders' && (
              <div>
                <h1 className="font-serif text-3xl italic text-gold mb-8">طلباتي</h1>
                {loading ? (
                  <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="skeleton h-28" />)}</div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-16 border border-gold/10">
                    <p className="text-white/30 mb-4">لا توجد طلبات بعد</p>
                    <Link href="/" className="text-xs text-gold border border-gold/30 px-5 py-2.5 hover:bg-gold hover:text-dark transition-all tracking-widest">تسوقي الآن</Link>
                  </div>
                ) : orders.map(order => (
                  <div key={order.id} className="border border-gold/10 p-6 mb-4 hover:border-gold/25 transition-all">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <p className="text-sm font-medium text-gold tracking-widest">#{order.orderNumber}</p>
                        <p className="text-xs text-white/30 mt-1">{formatDate(order.createdAt)}</p>
                      </div>
                      <span className={`text-[10px] tracking-widest border px-3 py-1 ${getOrderStatusColor(order.status)}`}>{getOrderStatusLabel(order.status)}</span>
                    </div>
                    <div className="text-xs text-white/40 mb-3 line-clamp-1">
                      {order.items?.map(i => i.nameAr).join('، ')}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/30 text-xs">{order.items?.length} منتج · {order.shippingCity}</span>
                      <span className="text-lg font-bold text-gold">{formatPrice(order.total)}</span>
                    </div>
                    {order.trackingNumber && (
                      <div className="mt-3 pt-3 border-t border-gold/10 text-xs text-white/30">
                        رقم التتبع: <span className="text-gold">{order.trackingNumber}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Addresses */}
            {tab === 'addresses' && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h1 className="font-serif text-3xl italic text-gold">عناويني</h1>
                  <button onClick={() => {/* open modal */}} className="text-xs border border-gold/30 text-gold px-4 py-2 hover:bg-gold hover:text-dark transition-all tracking-widest">
                    + عنوان جديد
                  </button>
                </div>
                {addresses.length === 0 ? (
                  <div className="text-center py-16 border border-gold/10">
                    <p className="text-white/30">لا توجد عناوين محفوظة</p>
                  </div>
                ) : addresses.map(addr => (
                  <div key={addr.id} className="border border-gold/10 p-5 mb-4 relative hover:border-gold/25 transition-all">
                    {addr.isDefault && (
                      <span className="absolute top-4 left-4 text-[10px] tracking-widest text-gold border border-gold/30 px-2 py-0.5 bg-gold/5">افتراضي</span>
                    )}
                    <p className="font-medium text-white/80 mb-1">{addr.fullName}</p>
                    <p className="text-sm text-white/40 leading-relaxed">
                      {addr.street}، {addr.district && `${addr.district}، `}{addr.city}
                    </p>
                    <p className="text-xs text-white/30 mt-1">{addr.phone}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Notifications */}
            {tab === 'notifications' && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h1 className="font-serif text-3xl italic text-gold">الإشعارات</h1>
                  {unreadCount > 0 && (
                    <button onClick={async () => {
                      await fetch('/api/user/notifications', { method: 'PATCH' })
                      setNotifications(n => n.map(i => ({ ...i, isRead: true })))
                    }} className="text-xs text-white/40 hover:text-gold transition-colors">تحديد الكل كمقروء</button>
                  )}
                </div>
                {notifications.length === 0 ? (
                  <div className="text-center py-16 border border-gold/10">
                    <p className="text-white/30">لا توجد إشعارات</p>
                  </div>
                ) : notifications.map(n => (
                  <div key={n.id} className={`flex gap-4 p-4 mb-3 border transition-all ${!n.isRead ? 'border-gold/20 bg-gold/3' : 'border-gold/8'}`}>
                    <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${n.isRead ? 'bg-white/20' : 'bg-gold'}`} />
                    <div className="flex-1">
                      <p className={`text-sm mb-1 ${n.isRead ? 'text-white/50' : 'text-white/80 font-medium'}`}>{n.titleAr}</p>
                      {n.bodyAr && <p className="text-xs text-white/30">{n.bodyAr}</p>}
                      <p className="text-[10px] text-white/20 mt-2">{formatDate(n.createdAt, { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Settings */}
            {tab === 'settings' && (
              <div>
                <h1 className="font-serif text-3xl italic text-gold mb-8">إعداداتي</h1>
                <div className="border border-gold/15 p-6 max-w-lg">
                  <h2 className="text-sm tracking-widest text-white/50 mb-6 pb-3 border-b border-gold/10">المعلومات الشخصية</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs tracking-widest text-gold/80 mb-2">الاسم الكامل</label>
                      <input defaultValue={session.user.name ?? ''} className="input-luxury w-full" />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest text-gold/80 mb-2">البريد الإلكتروني</label>
                      <input defaultValue={session.user.email ?? ''} className="input-luxury w-full" disabled />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest text-gold/80 mb-2">كلمة المرور الجديدة</label>
                      <input type="password" placeholder="اتركيها فارغة إن لم تريدي التغيير" className="input-luxury w-full" />
                    </div>
                  </div>
                  <button className="mt-6 px-8 py-3 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors">حفظ التغييرات</button>
                </div>
              </div>
            )}

            {/* Wishlist tab */}
            {tab === 'wishlist' && (
              <div>
                <h1 className="font-serif text-3xl italic text-gold mb-8">قائمة الأمنيات</h1>
                <p className="text-white/40 text-sm">يمكنكِ مشاهدة منتجاتك المفضلة من أيقونة القلب في شريط التنقل.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
