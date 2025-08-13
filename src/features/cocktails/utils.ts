import type { Drink } from './types'

export const filterByFirstLetter = (drinks: Drink[], letter: string) =>
  drinks.filter(d => d.strDrink?.toLowerCase().startsWith(letter.toLowerCase()))

export const extractIngredients = (drink: Drink) => {
  const items: { ingredient: string; measure?: string }[] = []
  for (let i = 1; i <= 15; i++) {
    const ing = drink[`strIngredient${i}`]
    const meas = drink[`strMeasure${i}`]
    if (ing) items.push({ ingredient: ing, measure: meas ?? undefined })
  }
  return items
}
