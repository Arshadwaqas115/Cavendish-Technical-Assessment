import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useLookupByIdQuery } from '@/features/cocktails/cocktailsApi'
import { extractIngredients } from '@/features/cocktails/utils'

type Props = { id: string | null; onOpenChange: (open: boolean) => void }

export default function CocktailModal({ id, onOpenChange }: Props) {
  const open = !!id
  const { data, isFetching } = useLookupByIdQuery(id!, { skip: !id })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{data?.strDrink ?? 'Loading…'}</DialogTitle>
        </DialogHeader>
        {isFetching && <div className="h-40 animate-pulse rounded bg-muted" />}
        {!isFetching && data && (
          <div className="space-y-3">
            <img src={data.strDrinkThumb} alt={data.strDrink} className="rounded" />
            <div className="text-sm opacity-80">
              <p><strong>Alcohol:</strong> {data.strAlcoholic}</p>
              <p><strong>Glass:</strong> {data.strGlass}</p>
            </div>
            <div>
              <h4 className="font-medium mb-1">Ingredients</h4>
              <ul className="list-disc pl-5 text-sm">
                {extractIngredients(data).map((x, i) => (
                  <li key={i}>{x.ingredient}{x.measure ? ` — ${x.measure}` : ''}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-1">Instructions</h4>
              <p className="text-sm leading-relaxed">{data.strInstructions}</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
