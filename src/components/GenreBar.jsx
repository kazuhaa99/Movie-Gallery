import { memo } from 'react'
import { useMovies } from '../context/MovieContext'
import { GENRES } from '../services/api'
import styles from './GenreBar.module.css'

const FEATURED = [28, 18, 878, 27, 53, 35, 80, 14, 10749, 36, 12, 16]

const GenreBar = memo(function GenreBar() {
  const { activeGenre, setGenre } = useMovies()

  return (
    <div className={styles.wrap}>
      <div className={styles.bar}>
        <button
          className={`${styles.chip} ${!activeGenre ? styles.active : ''}`}
          onClick={() => setGenre(null)}
        >All</button>
        {FEATURED.map(id => (
          <button
            key={id}
            className={`${styles.chip} ${activeGenre === id ? styles.active : ''}`}
            onClick={() => setGenre(activeGenre === id ? null : id)}
          >{GENRES[id]}</button>
        ))}
      </div>
    </div>
  )
})

export default GenreBar
