import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useMovies } from '../context/MovieContext'
import MovieCard from '../components/MovieCard'
import styles from './Favorites.module.css'

export default function Favorites() {
  const { favorites, viewMode } = useMovies()
  const [filter, setFilter] = useState('')

  const filtered = useMemo(() => {
    if (!filter.trim()) return favorites
    const q = filter.toLowerCase()
    return favorites.filter(m => m.title.toLowerCase().includes(q))
  }, [favorites, filter])

  if (favorites.length === 0) return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.heading}>Favorites</h1>
      </div>
      <div className={styles.empty}>
        <div className={styles.emptyHeart}>♡</div>
        <h2>Your collection is empty</h2>
        <p>Save films you love and they'll appear here</p>
        <Link to="/" className={styles.browseLink}>Browse Films</Link>
      </div>
    </div>
  )

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.heading}>Favorites</h1>
          <p className={styles.sub}>{favorites.length} film{favorites.length !== 1 ? 's' : ''} saved</p>
        </div>
        <input
          type="text"
          placeholder="Filter…"
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className={styles.filterInput}
          aria-label="Filter favorites"
        />
      </div>

      {filtered.length === 0 ? (
        <div className={styles.noMatch}>No matches for "{filter}"</div>
      ) : viewMode === 'grid' ? (
        <div className={styles.grid}>
          {filtered.map((m, i) => (
            <div key={m.id} style={{ animation: `fadeUp .4s ease ${i * .04}s both` }}>
              <MovieCard movie={m} />
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.list}>
          {filtered.map(m => <MovieCard key={m.id} movie={m} listView />)}
        </div>
      )}
    </div>
  )
}
