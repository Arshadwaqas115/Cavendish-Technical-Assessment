import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import Home from '@/pages/Home'
import { Provider } from 'react-redux'
import { store } from '@/app/store'
import { MemoryRouter } from 'react-router-dom'

const renderAt = (url: string) =>
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[url]}>
        <Home />
      </MemoryRouter>
    </Provider>
  )

describe('URL state', () => {
  it('restores view from URL params', async () => {
    renderAt('/?letter=A&q=martini')
    await waitFor(() => {
      expect(screen.getByText(/Apple Martini/)).toBeInTheDocument()
    })
  })
})
