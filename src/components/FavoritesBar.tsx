import type { Drink } from '@/features/cocktails/types'
import CocktailCard from './CocktailCard'
import { useAppSelector } from '@/app/hooks'

type Props = { drinks: Drink[]; onOpen: (id: string) => void }

export default function FavoritesBar({ drinks, onOpen }: Props) {
  const favIds = useAppSelector((s) => s.favorites.ids)
  const favDrinks = drinks.filter((d) => favIds.includes(d.idDrink))
  if (!favDrinks.length) return null

  return (
    <section aria-label="Favorites" className="space-y-3">
      <h3 className="text-lg font-semibold">Favorites</h3>
      <div className="grid grid-cols-cards gap-4">
        {favDrinks.map((d) => (
          <CocktailCard key={d.idDrink} drink={d} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}
