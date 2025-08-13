import { Input } from '@/components/ui/input'
import { useState, useEffect } from 'react'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { X } from 'lucide-react'

type Props = { value: string; onChange: (val: string) => void }

export default function SearchBar({ value, onChange }: Props) {
  const [text, setText] = useState(value)
  const debounced = useDebouncedValue(text, 500)

  // ✅ Only update local text if value actually changed
  useEffect(() => {
    if (value !== text) {
      setText(value)
    }
  }, [value]) // intentionally no `text` here

  // ✅ Only call parent if value actually changes & meets length rules
  useEffect(() => {
    if ((debounced.length === 0 || debounced.length >= 3) && debounced !== value) {
      onChange(debounced)
    }
  }, [debounced, value, onChange])

  return (
    <div className="relative w-full max-w-sm mx-auto">
      <Input
        value={text}
        placeholder="Search cocktails (min 3 chars)…"
        onChange={(e) => setText(e.target.value)}
        className="pr-10"
        aria-label="Search cocktails"
      />
      {text && (
        <button
          aria-label="Clear"
          className="absolute right-2 top-1/2 -translate-y-1/2"
          onClick={() => setText('')}
        >
          <X className="w-4 h-4 opacity-70" />
        </button>
      )}
    </div>
  )
}
