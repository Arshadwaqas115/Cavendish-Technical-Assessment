import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Heart } from 'lucide-react'
import type { Drink } from '@/features/cocktails/types'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { toggleFavorite } from '@/state/favorites'
import clsx from 'clsx'

type Props = { drink: Drink; onOpen: (id: string) => void }

export default function CocktailCard({ drink, onOpen }: Props) {
  const dispatch = useAppDispatch()
  const fav = useAppSelector((s) => s.favorites.ids.includes(drink.idDrink))

  return (
    <Card
      role="button"
      onClick={() => onOpen(drink.idDrink)}
      // Stable pointer on the whole surface + no text selection; keep shadow hover smooth
      className="
        relative overflow-hidden transition-shadow hover:shadow-lg
        cursor-pointer select-none
        [&_*]:cursor-pointer
      "
      // Inline style gives this the highest specificity among styles
      style={{ cursor: 'pointer' }}
    >
      {/* Do not let inner content steal pointer events; parent handles clicks cleanly */}
      <img
        src={drink.strDrinkThumb}
        alt={drink.strDrink}
        loading="lazy"
        className="h-40 w-full object-cover pointer-events-none"
      />
      <CardHeader className="py-2 pointer-events-none">
        <CardTitle className="text-base truncate">{drink.strDrink}</CardTitle>
      </CardHeader>
      {/* Extra bottom padding so text sits above the heart button */}
      <CardContent className="py-0 pb-8 text-sm opacity-80 pointer-events-none">
        <div className="flex items-center justify-between">
          <span>{drink.strAlcoholic}</span>
          <span className="truncate">{drink.strGlass}</span>
        </div>
      </CardContent>
      <CardFooter className="pointer-events-none" />

      {/* Heart remains fully interactive */}
      <button
        aria-label={fav ? 'Remove favorite' : 'Add favorite'}
        className={clsx(
          'absolute bottom-2 right-2 rounded-full p-2 shadow bg-background/90 hover:bg-background',
          'cursor-pointer pointer-events-auto',
          '[&_svg]:pointer-events-none',
          fav && 'text-red-500'
        )}
        onClick={(e) => {
          e.stopPropagation()
          dispatch(toggleFavorite(drink.idDrink))
        }}
      >
        <Heart className={clsx('w-5 h-5', fav && 'fill-current')} />
      </button>
    </Card>
  )
}
