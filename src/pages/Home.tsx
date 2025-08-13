import { useEffect, useMemo, useState } from 'react'
import SearchBar from '@/components/SearchBar'
import LetterFilter from '@/components/LetterFilter'
import LoadingGrid from '@/components/LoadingGrid'
import ErrorState from '@/components/ErrorState'
import EmptyState from '@/components/EmptyState'
import CocktailGrid from '@/components/CocktailGrid'
import CocktailModal from '@/components/CocktailModal'
import ChartsPanel from '@/components/ChartsPanel'
import FavoritesBar from '@/components/FavoritesBar'
import { useFilterByLetterQuery, useSearchByNameQuery } from '@/features/cocktails/cocktailsApi'
import { filterByFirstLetter } from '@/features/cocktails/utils'
import { useUrlState } from '@/hooks/useUrlState'

export default function Home() {
  const [url, setUrl] = useUrlState({ letter: 'A', q: '' })
  const letter = url.letter || 'A'
  const q = url.q || ''

  const { data: byLetter = [], isLoading: isLoadingLetter, isError: isErrorLetter } = useFilterByLetterQuery(letter, { skip: !letter })
  const enableSearch = q.length >= 3
  const { data: bySearch = [], isFetching: isFetchingSearch, isError: isErrorSearch } = useSearchByNameQuery(q, { skip: !enableSearch })

  const combined = useMemo(() => {
    if (enableSearch) return filterByFirstLetter(bySearch, letter)
    return byLetter
  }, [byLetter, bySearch, enableSearch, letter])

  const [openId, setOpenId] = useState<string | null>(null)
  useEffect(() => {}, [])

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 space-y-6">
      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <SearchBar value={q} onChange={(val) => setUrl({ q: val || undefined })} />
        <LetterFilter value={letter} onChange={(l) => setUrl({ letter: l })} />
      </div>

      {(isErrorLetter || isErrorSearch) && <ErrorState message="Unable to load cocktails. Please try again." />}

      {(isLoadingLetter || isFetchingSearch) && !combined.length ? (
        <LoadingGrid />
      ) : combined.length ? (
        <>
          <FavoritesBar drinks={combined} onOpen={setOpenId} />
          <CocktailGrid drinks={combined} onOpen={setOpenId} />
          <ChartsPanel drinks={combined} />
        </>
      ) : (
        <EmptyState message={enableSearch ? 'No matches for your search.' : 'No cocktails for this letter.'} />
      )}

      <CocktailModal id={openId} onOpenChange={(o) => !o && setOpenId(null)} />
    </div>
  )
}
