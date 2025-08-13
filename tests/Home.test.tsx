import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import Home from '@/pages/Home'
import { Provider } from 'react-redux'
import { store } from '@/app/store'
import { BrowserRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'

function renderApp() {
  return render(
    <Provider store={store}>
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    </Provider>
  )
}

describe('Home', () => {
  it('loads default letter A on first render', async () => {
    renderApp()
    await waitFor(() => {
      expect(screen.getByText('A1')).toBeInTheDocument()
      expect(screen.getByText('ABC')).toBeInTheDocument()
    })
  })

  it('debounces search and requires ≥3 chars', async () => {
    renderApp()
    const input = screen.getByLabelText(/search cocktails/i)
    await userEvent.type(input, 'ma')
    await new Promise((r) => setTimeout(r, 600))
    expect(screen.getByText('A1')).toBeInTheDocument()

    await userEvent.type(input, 'rtini')
    await waitFor(() => {
      expect(screen.getByText('Apple Martini')).toBeInTheDocument()
    })
  })

  it('filters search results by selected letter', async () => {
    renderApp()
    const input = screen.getByLabelText(/search cocktails/i)
    await userEvent.type(input, 'martini')
    await waitFor(() => expect(screen.getByText(/Apple Martini/)).toBeInTheDocument())
  })
})
