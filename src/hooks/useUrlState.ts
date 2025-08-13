import { useEffect, useMemo } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'

export function useUrlState(defaults: Record<string, string>) {
  const [params] = useSearchParams()
  const navigate = useNavigate()

  const state = useMemo(() => {
    const out: Record<string, string> = { ...defaults }
    params.forEach((v, k) => { out[k] = v })
    return out
  }, [params, defaults])

  function setUrl(next: Record<string, string | undefined>) {
    const url = new URL(window.location.href)
    Object.entries(next).forEach(([k, v]) => {
      if (!v) url.searchParams.delete(k)
      else url.searchParams.set(k, v)
    })
    navigate(`${url.pathname}?${url.searchParams.toString()}`, { replace: true })
  }

  useEffect(() => {
    const missing = Object.entries(defaults).filter(([k]) => !params.has(k))
    if (missing.length) {
      const merged: Record<string, string> = { ...defaults }
      params.forEach((v, k) => (merged[k] = v))
      setUrl(merged)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return [state, setUrl] as const
}
