'use client'

interface SizeSelectorProps {
  sizes: string[]
  selected: string
  onSelect: (size: string) => void
}

export default function SizeSelector({ sizes, selected, onSelect }: SizeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((size) => (
        <button
          key={size}
          onClick={() => onSelect(size)}
          className={`
            min-w-[44px] h-10 px-3 border text-[11px] font-medium tracking-[0.1em] uppercase transition-all duration-200
            ${selected === size
              ? 'border-stone-900 bg-stone-900 text-white'
              : 'border-stone-300 text-stone-600 hover:border-stone-700 hover:text-stone-900'
            }
          `}
        >
          {size}
        </button>
      ))}
    </div>
  )
}
