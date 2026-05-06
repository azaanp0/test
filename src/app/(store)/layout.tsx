import { SessionProvider } from 'next-auth/react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WishlistDrawer from '@/components/home/WishlistDrawer'
import { auth } from '@/lib/auth'

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  return (
    <SessionProvider session={session}>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <WishlistDrawer />
    </SessionProvider>
  )
}
