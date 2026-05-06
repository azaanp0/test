'use client'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface FilterState {
  minPrice?: number
  maxPrice?: number
  brands: string[]
  isNew?: boolean
  isSale?: boolean
  sort: string
}

interface ProductFiltersProps {
  brands?: string[]
  initialFilters?: Partial<FilterState>
  onChange: (filters: FilterState) => void
}

export default function ProductFilters({ brands = [], initialFilters = {}, onChange }: ProductFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    sort: 'newest',
    ...initialFilters,
  })
  const [minInput, setMinInput] = useState(initialFilters.minPrice?.toString() ?? '')
  const [maxInput, setMaxInput] = useState(initialFilters.maxPrice?.toString() ?? '')
  const [expanded, setExpanded] = useState({ price: true, brand: true, type: true })

  const update = (partial: Partial<FilterState>) => {
    const next = { ...filters, ...partial }
    setFilters(next)
    onChange(next)
  }

  const toggleBrand = (brand: string) => {
    const brands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand]
    update({ brands })
  }

  const applyPrice = () => {
    update({
      minPrice: minInput ? parseFloat(minInput) : undefined,
      maxPrice: maxInput ? parseFloat(maxInput) : undefined,
    })
  }

  const clearAll = () => {
    setMinInput(''); setMaxInput('')
    const reset: FilterState = { brands: [], sort: 'newest' }
    setFilters(reset)
    onChange(reset)
  }

  const hasFilters = filters.brands.length > 0 || filters.minPrice || filters.maxPrice || filters.isNew || filters.isSale

  const Section = ({ title, id, children }: { title: string; id: keyof typeof expanded; children: React.ReactNode }) => (
    <div className="border-b border-gold/8 pb-4 mb-4">
      <button onClick={() => setExpanded(e => ({ ...e, [id]: !e[id] }))}
        className="flex items-center justify-between w-full mb-3 text-xs tracking-widest text-white/50 hover:text-white/70 transition-colors">
        {title}
        <span className={`text-gold/40 transition-transform ${expanded[id] ? 'rotate-45' : ''}`}>+</span>
      </button>
      {expanded[id] && <div className="space-y-2">{children}</div>}
    </div>
  )

  return (
    <div className="w-56 shrink-0">
      <div className="flex items-center justify-between mb-5">
        <p className="text-xs tracking-widest text-white/50">الفلاتر</p>
        {hasFilters && (
          <button onClick={clearAll} className="text-[10px] text-red-400/70 hover:text-red-400 transition-colors">
            مسح الكل
          </button>
        )}
      </div>

      {/* Sort */}
      <Section title="ترتيب" id="price">
        <select value={filters.sort} onChange={e => update({ sort: e.target.value })}
          className="w-full input-luxury py-2 text-xs">
          <option value="newest">الأحدث</option>
          <option value="popular">الأكثر شعبية</option>
          <option value="price_asc">السعر: من الأقل</option>
          <option value="price_desc">السعر: من الأعلى</option>
          <option value="rating">الأعلى تقييماً</option>
        </select>
      </Section>

      {/* Price range */}
      <Section title="نطاق السعر" id="brand">
        <div className="flex items-center gap-2">
          <input value={minInput} onChange={e => setMinInput(e.target.value)}
            placeholder="من" className="input-luxury flex-1 py-1.5 text-xs text-center" />
          <span className="text-white/20 text-xs">—</span>
          <input value={maxInput} onChange={e => setMaxInput(e.target.value)}
            placeholder="إلى" className="input-luxury flex-1 py-1.5 text-xs text-center" />
        </div>
        <button onClick={applyPrice} className="w-full text-[10px] text-gold border border-gold/20 py-1.5 hover:bg-gold hover:text-dark transition-all tracking-widest mt-1">
          تطبيق
        </button>
      </Section>

      {/* Type filters */}
      <Section title="النوع" id="type">
        {[
          { key: 'isNew', label: 'الجديد فقط' },
          { key: 'isSale', label: 'التخفيضات' },
        ].map(f => (
          <label key={f.key} className="flex items-center gap-2 cursor-pointer group">
            <div onClick={() => update({ [f.key]: !filters[f.key as keyof FilterState] })}
              className={cn(
                'w-4 h-4 border flex items-center justify-center text-[10px] transition-all cursor-pointer',
                filters[f.key as keyof FilterState] ? 'border-gold bg-gold text-dark' : 'border-gold/20 group-hover:border-gold/50'
              )}>
              {filters[f.key as keyof FilterState] && '✓'}
            </div>
            <span className="text-xs text-white/50 group-hover:text-white/70 transition-colors">{f.label}</span>
          </label>
        ))}
      </Section>

      {/* Brands */}
      {brands.length > 0 && (
        <Section title="الماركة" id="type">
          {brands.map(brand => (
            <label key={brand} className="flex items-center gap-2 cursor-pointer group">
              <div onClick={() => toggleBrand(brand)}
                className={cn(
                  'w-4 h-4 border flex items-center justify-center text-[10px] transition-all cursor-pointer',
                  filters.brands.includes(brand) ? 'border-gold bg-gold text-dark' : 'border-gold/20 group-hover:border-gold/50'
                )}>
                {filters.brands.includes(brand) && '✓'}
              </div>
              <span className="text-xs text-white/50 group-hover:text-white/70 transition-colors">{brand}</span>
            </label>
          ))}
        </Section>
      )}
    </div>
  )
}
