import { useCallback } from 'react'
import { useMovies } from '../context/MovieContext'
import { fetchSearch } from '../services/api'
import { useFetch } from '../hooks'
import MovieCard from '../components/MovieCard'
import styles from './Search.module.css'

export default function Search() {
  const { searchQuery, viewMode } = useMovies()

  const { data, loading } = useFetch(
    useCallback(() => fetchSearch(searchQuery), [searchQuery])
  )

  const results = data?.results || []

  if (!searchQuery) return (
    <div className={styles.page}>
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>⌕</div>
        <h2>Search for a film</h2>
        <p>Start typing in the search bar above</p>
      </div>
    </div>
  )

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.heading}>
          Results for <em>"{searchQuery}"</em>
        </h1>
        {!loading && <span className={styles.count}>{results.length} films found</span>}
      </div>

      {loading ? (
        <div className={styles.grid}>
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className={styles.skelCard} style={{ animationDelay: `${i * .05}s` }} />
          ))}
        </div>
      ) : results.length > 0 ? (
        viewMode === 'grid' ? (
          <div className={styles.grid}>
            {results.map(m => <MovieCard key={m.id} movie={m} />)}
          </div>
        ) : (
          <div className={styles.list}>
            {results.map(m => <MovieCard key={m.id} movie={m} listView />)}
          </div>
        )
      ) : (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>✗</div>
          <h2>No results</h2>
          <p>Try a different title or keyword</p>
        </div>
      )}
    </div>
  )
}
