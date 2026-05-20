import { useMemo, useCallback, memo } from 'react'
import { useMovies } from '../context/MovieContext'
import { fetchPopular, fetchByGenre } from '../services/api'
import { useFetch, usePagination } from '../hooks'
import MovieCard from '../components/MovieCard'
import GenreBar from '../components/GenreBar'
import Hero from '../components/Hero'
import styles from './Home.module.css'

const SORT_OPTIONS = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'rating', label: 'Rating' },
  { value: 'year_desc', label: 'Newest' },
  { value: 'year_asc', label: 'Oldest' },
  { value: 'title', label: 'A–Z' },
]

const Controls = memo(function Controls({ viewMode, setView, sortBy, setSort, total }) {
  return (
    <div className={styles.controls}>
      <span className={styles.count}>{total} films</span>
      <div className={styles.right}>
        <select
          value={sortBy}
          onChange={e => setSort(e.target.value)}
          className={styles.select}
          aria-label="Sort by"
        >
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <div className={styles.viewToggle}>
          <button
            className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewActive : ''}`}
            onClick={() => setView('grid')} aria-label="Grid view"
          >⊞</button>
          <button
            className={`${styles.viewBtn} ${viewMode === 'list' ? styles.viewActive : ''}`}
            onClick={() => setView('list')} aria-label="List view"
          >☰</button>
        </div>
      </div>
    </div>
  )
})

function sortMovies(movies, sortBy) {
  const arr = [...movies]
  switch (sortBy) {
    case 'rating': return arr.sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0))
    case 'year_desc': return arr.sort((a, b) => (b.release_date || '').localeCompare(a.release_date || ''))
    case 'year_asc': return arr.sort((a, b) => (a.release_date || '').localeCompare(b.release_date || ''))
    case 'title': return arr.sort((a, b) => a.title.localeCompare(b.title))
    default: return arr.sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
  }
}

export default function Home() {
  const { activeGenre, viewMode, setView, sortBy, setSort } = useMovies()
  const { page, next, prev, reset } = usePagination(10)

  const fetchFn = useCallback(
    () => activeGenre ? fetchByGenre(activeGenre, page) : fetchPopular(page),
    [activeGenre, page]
  )
  const { data, loading, error } = useFetch(fetchFn)

  const sorted = useMemo(
    () => data?.results ? sortMovies(data.results, sortBy) : [],
    [data, sortBy]
  )

  const handleSort = useCallback((s) => { setSort(s); reset() }, [setSort, reset])

  return (
    <div className={styles.page}>
      <Hero />
      <GenreBar />

      <Controls
        viewMode={viewMode} setView={setView}
        sortBy={sortBy} setSort={handleSort}
        total={data?.results?.length ?? 0}
      />

      {error && <div className={styles.error}>Could not load films. {error}</div>}

      {loading ? (
        <div className={viewMode === 'list' ? styles.listSkeleton : styles.grid}>
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className={viewMode === 'list' ? styles.skelListCard : styles.skelCard}
              style={{ animationDelay: `${i * .05}s` }} />
          ))}
        </div>
      ) : (
        <>
          {viewMode === 'grid' ? (
            <div className={styles.grid}>
              {sorted.map((m, i) => (
                <div key={m.id} style={{ animationDelay: `${i * .04}s` }}>
                  <MovieCard movie={m} />
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.list}>
              {sorted.map(m => <MovieCard key={m.id} movie={m} listView />)}
            </div>
          )}
        </>
      )}

      <div className={styles.pagination}>
        <button className={styles.pageBtn} onClick={prev} disabled={page === 1}>‹ Prev</button>
        <span className={styles.pageNum}>Page {page}</span>
        <button className={styles.pageBtn} onClick={next}>Next ›</button>
      </div>
    </div>
  )
}
