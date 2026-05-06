'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatPrice, formatDate, getOrderStatusLabel, getOrderStatusColor } from '@/lib/utils'
import type { DashboardStats } from '@/types'

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/stats').then(r => r.json()).then(setStats).finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="p-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[1,2,3,4].map(i => <div key={i} className="skeleton h-28 rounded-none" />)}
      </div>
    </div>
  )

  const kpis = [
    { label: 'الإيرادات (هذا الشهر)', value: formatPrice(stats?.totalRevenue ?? 0), growth: stats?.revenueGrowth ?? 0, icon: '◈' },
    { label: 'الطلبات (هذا الشهر)', value: stats?.totalOrders ?? 0, growth: stats?.ordersGrowth ?? 0, icon: '◻' },
    { label: 'إجمالي العملاء', value: stats?.totalCustomers ?? 0, growth: 0, icon: '◉' },
    { label: 'المنتجات النشطة', value: stats?.totalProducts ?? 0, growth: 0, icon: '◇' },
  ]

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">DASHBOARD</p>
          <h1 className="text-2xl font-medium text-white/80">لوحة التحكم</h1>
        </div>
        <div className="text-xs text-white/30">{new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {kpis.map(kpi => (
          <div key={kpi.label} className="border border-gold/15 p-5 bg-dark-50 hover:border-gold/30 transition-all">
            <div className="flex items-start justify-between mb-3">
              <span className="text-xl text-gold/30">{kpi.icon}</span>
              {kpi.growth !== 0 && (
                <span className={`text-[10px] tracking-wide px-2 py-0.5 border ${kpi.growth > 0 ? 'text-green-400 border-green-500/30 bg-green-500/5' : 'text-red-400 border-red-500/30 bg-red-500/5'}`}>
                  {kpi.growth > 0 ? '+' : ''}{kpi.growth}%
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-white mb-1">{kpi.value}</p>
            <p className="text-xs text-white/30">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        {/* Revenue chart */}
        <div className="xl:col-span-2 border border-gold/15 p-5 bg-dark-50">
          <p className="text-sm text-white/60 tracking-widest mb-6">الإيرادات الشهرية</p>
          <div className="flex items-end gap-2 h-40">
            {(stats?.revenueByMonth ?? []).map((m, i) => {
              const maxRev = Math.max(...(stats?.revenueByMonth.map(x => x.revenue) ?? [1]))
              const pct = maxRev > 0 ? (m.revenue / maxRev) * 100 : 0
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-gold/20 relative" style={{ height: `${Math.max(pct, 4)}%` }}>
                    <div className="absolute inset-0 bg-gold opacity-60 hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-[9px] text-white/20 text-center leading-tight">{m.month.split(' ')[0]}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Orders by status */}
        <div className="border border-gold/15 p-5 bg-dark-50">
          <p className="text-sm text-white/60 tracking-widest mb-6">حالة الطلبات</p>
          <div className="space-y-3">
            {Object.entries(stats?.ordersByStatus ?? {}).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <span className={`text-[10px] tracking-widest border px-2 py-0.5 ${getOrderStatusColor(status as never)}`}>{getOrderStatusLabel(status as never)}</span>
                <span className="text-sm font-bold text-gold">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent orders */}
        <div className="border border-gold/15 bg-dark-50">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gold/10">
            <p className="text-sm text-white/60 tracking-widest">آخر الطلبات</p>
            <Link href="/admin/orders" className="text-[10px] text-gold tracking-widest hover:underline">عرض الكل</Link>
          </div>
          <div>
            {(stats?.recentOrders ?? []).slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between px-5 py-3.5 border-b border-gold/5 hover:bg-white/2 transition-colors">
                <div>
                  <p className="text-xs font-medium text-gold">#{order.orderNumber}</p>
                  <p className="text-[10px] text-white/30 mt-0.5">{formatDate(order.createdAt)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] tracking-widest border px-2 py-0.5 ${getOrderStatusColor(order.status)}`}>{getOrderStatusLabel(order.status)}</span>
                  <span className="text-sm font-bold text-gold">{formatPrice(order.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top products */}
        <div className="border border-gold/15 bg-dark-50">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gold/10">
            <p className="text-sm text-white/60 tracking-widest">أكثر المنتجات مبيعاً</p>
            <Link href="/admin/products" className="text-[10px] text-gold tracking-widest hover:underline">عرض الكل</Link>
          </div>
          <div>
            {(stats?.topProducts ?? []).map((item, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5 border-b border-gold/5 hover:bg-white/2 transition-colors">
                <span className="text-xs text-white/20 w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white/70 truncate">{item.product?.nameAr}</p>
                  <p className="text-[10px] text-white/30">{item.totalSold} قطعة</p>
                </div>
                <span className="text-sm font-bold text-gold shrink-0">{formatPrice(item.revenue)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
