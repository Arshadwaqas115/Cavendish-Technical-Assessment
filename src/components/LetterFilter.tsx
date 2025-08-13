import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

type Props = { value: string; onChange: (v: string) => void }

export default function LetterFilter({ value, onChange }: Props) {
  return (
    <ToggleGroup type="single" value={value} onValueChange={(v) => v && onChange(v)} className="flex flex-wrap gap-1">
      {letters.map((l) => (
        <ToggleGroupItem key={l} value={l} className="w-8 justify-center">
          {l}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
