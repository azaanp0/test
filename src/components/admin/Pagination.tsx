interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
    if (totalPages <= 7) return i + 1
    if (page <= 4) return i + 1
    if (page >= totalPages - 3) return totalPages - 6 + i
    return page - 3 + i
  })

  return (
    <div className="flex items-center justify-center gap-1.5 mt-6">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="w-9 h-9 border border-gold/20 text-gold/50 hover:border-gold hover:text-gold transition-all disabled:opacity-20 flex items-center justify-center text-sm"
      >
        ›
      </button>
      {pages.map(p => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`w-9 h-9 border text-xs transition-all ${p === page ? 'border-gold bg-gold text-dark' : 'border-gold/20 text-white/40 hover:border-gold/50 hover:text-white/70'}`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="w-9 h-9 border border-gold/20 text-gold/50 hover:border-gold hover:text-gold transition-all disabled:opacity-20 flex items-center justify-center text-sm"
      >
        ‹
      </button>
    </div>
  )
}
