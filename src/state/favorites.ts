import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type FavoritesState = { ids: string[] }
const KEY = 'cavendish:favorites'

const load = (): string[] => {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}
const save = (ids: string[]) => localStorage.setItem(KEY, JSON.stringify(ids))

const initialState: FavoritesState = { ids: load() }

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload
      state.ids = state.ids.includes(id)
        ? state.ids.filter(x => x !== id)
        : [...state.ids, id]
      save(state.ids)
    },
    setFavorites(state, action: PayloadAction<string[]>) {
      state.ids = action.payload
      save(state.ids)
    }
  }
})

export const { toggleFavorite, setFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
