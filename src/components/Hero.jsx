import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { fetchTrending, imgUrl } from '../services/api'
import { useMovies } from '../context/MovieContext'
import styles from './Hero.module.css'

export default function Hero() {
  const [movies, setMovies] = useState([])
  const [idx, setIdx] = useState(0)
  const { toggleFavorite, isFavorite } = useMovies()

  useEffect(() => {
    fetchTrending().then(data => setMovies(data.slice(0, 5)))
  }, [])

  useEffect(() => {
    if (movies.length < 2) return
    const t = setInterval(() => setIdx(i => (i + 1) % movies.length), 7000)
    return () => clearInterval(t)
  }, [movies.length])

  const movie = movies[idx]
  if (!movies.length || !movie) return <div className={styles.skeleton} />

  const backdrop = imgUrl(movie.backdrop_path, 'original')
  const fav = isFavorite(movie.id)

  return (
    <div className={styles.hero}>
      <div className={styles.bg}>
        {backdrop
          ? <img key={movie.id} src={backdrop} alt="" className={styles.backdrop} />
          : <div className={styles.bgFallback} />}
        <div className={styles.vignette} />
      </div>

      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.tag}>Featured</span>
          <span className={styles.year}>{movie.release_date?.slice(0, 4)}</span>
          <span className={styles.rating}>★ {(movie.vote_average || 0).toFixed(1)}</span>
        </div>
        <h1 className={styles.title}>{movie.title}</h1>
        <p className={styles.overview}>{movie.overview?.slice(0, 200)}…</p>
        <div className={styles.actions}>
          <Link to={`/movie/${movie.id}`} className={styles.watchBtn}>
            <span>▶</span> View Details
          </Link>
          <button
            onClick={() => toggleFavorite(movie)}
            className={`${styles.favBtn} ${fav ? styles.favActive : ''}`}
          >
            {fav ? '♥ Saved' : '♡ Save'}
          </button>
        </div>
      </div>

      <div className={styles.dots}>
        {movies.map((_, i) => (
          <button key={i} className={`${styles.dot} ${i === idx ? styles.dotActive : ''}`}
            onClick={() => setIdx(i)} aria-label={`Slide ${i+1}`} />
        ))}
      </div>
    </div>
  )
}
