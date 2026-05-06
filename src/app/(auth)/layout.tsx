import { SessionProvider } from 'next-auth/react'
import { auth } from '@/lib/auth'
import Link from 'next/link'

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  return (
    <SessionProvider session={session}>
      <div className="min-h-screen bg-dark flex flex-col">
        <div className="p-6">
          <Link href="/" className="font-serif text-2xl italic text-gold tracking-widest">Sahr · سحر</Link>
        </div>
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          {children}
        </div>
      </div>
    </SessionProvider>
  )
}
