import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'سحر | عطور وجمال فاخر', template: '%s | سحر' },
  description: 'سحر — بيت العطور والجمال الفاخر. اكتشفي أرقى العطور والمنتجات الجمالية المستوحاة من التراث العربي الأصيل.',
  keywords: ['عطور', 'مكياج', 'جمال', 'عناية بالبشرة', 'سحر', 'luxury', 'perfume', 'beauty'],
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'https://sahr.sa'),
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    siteName: 'سحر',
  },
  other: { 'theme-color': '#C9A84C' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="min-h-screen bg-dark text-white font-arabic antialiased">
        {children}
        <Toaster
          position="bottom-left"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1A1A1A',
              color: '#FAFAF8',
              border: '1px solid rgba(201,168,76,0.3)',
              borderRadius: '0',
              fontFamily: 'Tajawal, sans-serif',
              fontSize: '14px',
              direction: 'rtl',
            },
          }}
        />
      </body>
    </html>
  )
}
