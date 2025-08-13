import type { Drink } from '@/features/cocktails/types'
import CocktailCard from './CocktailCard'

export default function CocktailGrid({ drinks, onOpen }: { drinks: Drink[]; onOpen: (id: string) => void }) {
  return (
    <div className="grid grid-cols-cards gap-4">
      {drinks.map((d) => (
        <CocktailCard key={d.idDrink} drink={d} onOpen={onOpen} />
      ))}
    </div>
  )
}
