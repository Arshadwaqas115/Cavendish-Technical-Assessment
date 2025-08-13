import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'

const base = 'https://www.thecocktaildb.com/api/json/v1/1'

const drinksA = [
  { idDrink: '111', strDrink: 'A1', strDrinkThumb: 'x', strAlcoholic: 'Alcoholic', strGlass: 'Cocktail glass' },
  { idDrink: '112', strDrink: 'ABC', strDrinkThumb: 'x', strAlcoholic: 'Non alcoholic', strGlass: 'Highball glass' }
]

const searchMartini = [
  { idDrink: '201', strDrink: 'Apple Martini', strDrinkThumb: 'x', strAlcoholic: 'Alcoholic', strGlass: 'Cocktail glass' },
  { idDrink: '202', strDrink: 'Apricot Martini', strDrinkThumb: 'x', strAlcoholic: 'Alcoholic', strGlass: 'Martini Glass' }
]

export const server = setupServer(
  http.get(`${base}/search.php`, ({ request }) => {
    const url = new URL(request.url)
    const q = url.searchParams.get('s')
    const f = url.searchParams.get('f')
    if (f === 'A') return HttpResponse.json({ drinks: drinksA })
    if (q === 'martini') return HttpResponse.json({ drinks: searchMartini })
    return HttpResponse.json({ drinks: [] })
  }),
  http.get(`${base}/lookup.php`, () => HttpResponse.json({ drinks: [searchMartini[0]] }))
)
