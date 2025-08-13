import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { ApiResponse, Drink } from './types'

const baseUrl = 'https://www.thecocktaildb.com/api/json/v1/1/'

export const cocktailsApi = createApi({
  reducerPath: 'cocktailsApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    searchByName: builder.query<Drink[], string>({
      query: (q) => `search.php?s=${encodeURIComponent(q)}`,
      transformResponse: (resp: ApiResponse) => resp.drinks ?? []
    }),
    filterByLetter: builder.query<Drink[], string>({
      query: (letter) => `search.php?f=${encodeURIComponent(letter)}`,
      transformResponse: (resp: ApiResponse) => resp.drinks ?? []
    }),
    lookupById: builder.query<Drink | null, string>({
      query: (id) => `lookup.php?i=${encodeURIComponent(id)}`,
      transformResponse: (resp: ApiResponse) => resp.drinks?.[0] ?? null
    })
  })
})

export const { useSearchByNameQuery, useFilterByLetterQuery, useLookupByIdQuery } = cocktailsApi
