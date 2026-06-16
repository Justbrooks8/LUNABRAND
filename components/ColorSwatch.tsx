'use client'

interface ColorSwatchProps {
  name: string
  hex: string
  selected?: boolean
  onClick?: () => void
  size?: 'sm' | 'md'
}

export default function ColorSwatch({ name, hex, selected = false, onClick, size = 'md' }: ColorSwatchProps) {
  const sizeClass = size === 'sm' ? 'w-5 h-5' : 'w-7 h-7'
  const isLight = ['#f0f0ee', '#f5f0e8', '#c8d8e8', '#f5f5f3', '#fafaf8'].includes(hex)

  return (
    <button
      onClick={onClick}
      title={name}
      className={`
        ${sizeClass} rounded-full transition-all duration-200 relative flex-shrink-0
        ${selected ? 'ring-2 ring-offset-2 ring-stone-700 scale-110' : 'hover:scale-110'}
        ${isLight ? 'border border-stone-200' : ''}
      `}
      style={{ backgroundColor: hex }}
    >
      <span className="sr-only">{name}</span>
    </button>
  )
}
