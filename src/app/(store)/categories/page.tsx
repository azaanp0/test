import Link from 'next/link'
import Image from 'next/image'
import { prisma } from '@/lib/prisma'

export const revalidate = 600
export const metadata = { title: 'الفئات' }

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    where: { isActive: true, parentId: null },
    include: { _count: { select: { products: { where: { isActive: true } } } } },
    orderBy: { sortOrder: 'asc' },
  })

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10">
        <div className="text-center mb-12">
          <p className="text-[11px] tracking-[6px] text-gold mb-3">SHOP</p>
          <h1 className="font-serif text-5xl italic text-white">الفئات</h1>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px">
          {categories.map(cat => (
            <Link key={cat.id} href={`/categories/${cat.slug}`}
              className="group relative bg-dark-100 overflow-hidden aspect-square">
              {cat.image ? (
                <Image src={cat.image} alt={cat.nameAr} fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width:768px) 50vw, 33vw" />
              ) : (
                <div className="w-full h-full bg-dark-50 flex items-center justify-center">
                  <span className="text-5xl opacity-10">{cat.icon}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[10px] tracking-[4px] text-gold/70 mb-1">{cat.nameEn}</p>
                <h3 className="text-xl font-medium text-white mb-1">{cat.nameAr}</h3>
                <p className="text-xs text-white/40">{cat._count.products} منتج</p>
                <span className="mt-3 inline-block text-xs tracking-widest text-gold border-b border-gold/50 pb-0.5 transition-all duration-300 group-hover:tracking-[6px]">
                  تسوقي الآن
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
