export interface Drink {
  idDrink: string
  strDrink: string
  strDrinkThumb: string
  strAlcoholic: 'Alcoholic' | 'Non alcoholic' | 'Optional alcohol' | string
  strGlass: string | null
  strInstructions: string | null
  [key: `strIngredient${number}`]: string | null | undefined
  [key: `strMeasure${number}`]: string | null | undefined
}

export interface ApiResponse { drinks: Drink[] | null }
