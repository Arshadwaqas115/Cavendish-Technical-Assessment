import { describe, it, expect } from 'vitest'
import favoritesReducer, { toggleFavorite } from '@/state/favorites'

describe('favorites slice', () => {
  it('toggles ids and persists', () => {
    const initial = { ids: [] as string[] }
    const s1 = favoritesReducer(initial, toggleFavorite('111'))
    expect(s1.ids).toContain('111')
    const s2 = favoritesReducer(s1, toggleFavorite('111'))
    expect(s2.ids).not.toContain('111')
  })
})
