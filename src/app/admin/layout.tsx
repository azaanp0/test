import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { SessionProvider } from 'next-auth/react'
import AdminSidebar from './AdminSidebar'

export const metadata = { title: { default: 'لوحة التحكم', template: '%s | سحر Admin' } }

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user || !['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
    redirect('/login?redirect=/admin')
  }
  return (
    <SessionProvider session={session}>
      <div className="min-h-screen bg-dark flex" dir="rtl">
        <AdminSidebar />
        <main className="flex-1 min-w-0 overflow-auto">
          <div className="h-full">{children}</div>
        </main>
      </div>
    </SessionProvider>
  )
}
