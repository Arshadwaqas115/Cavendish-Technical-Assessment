import { Martini } from 'lucide-react'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-background/70 border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-2">
        <Martini className="w-6 h-6" />
        <h1 className="text-xl font-semibold">Cavendish Cocktail Finder</h1>
      </div>
    </header>
  )
}
