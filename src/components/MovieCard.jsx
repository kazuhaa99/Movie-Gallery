import { memo, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useMovies } from '../context/MovieContext'
import { imgUrl } from '../services/api'
import { useInView } from '../hooks'
import styles from './MovieCard.module.css'

function StarRating({ score }) {
  const pct = (score / 10) * 100
  return (
    <span className={styles.stars} title={`${score.toFixed(1)} / 10`}>
      <span className={styles.starsEmpty}>★★★★★</span>
      <span className={styles.starsFill} style={{ width: pct + '%' }}>★★★★★</span>
    </span>
  )
}

const PALETTE = [
  ['#1a1035','#6b3fa0'],['#0d2137','#1a6b9a'],['#1a0d0d','#8b1a1a'],
  ['#0d1a0d','#2d6b1a'],['#1a150d','#8b6b1a'],['#0d1a1a','#1a6b6b'],
]

function PosterPlaceholder({ title, id }) {
  const idx = id % PALETTE.length
  const [dark, light] = PALETTE[idx]
  const letter = title?.[0]?.toUpperCase() || '?'
  return (
    <div className={styles.placeholder} style={{ background: `linear-gradient(135deg, ${dark}, ${light})` }}>
      <span className={styles.placeholderLetter}>{letter}</span>
      <span className={styles.placeholderTitle}>{title}</span>
    </div>
  )
}

const MovieCard = memo(function MovieCard({ movie, listView }) {
  const { toggleFavorite, toggleWatched, isFavorite, isWatched } = useMovies()
  const [imgErr, setImgErr] = useState(false)
  const [ref, inView] = useInView()
  const poster = imgUrl(movie.poster_path)
  const year = movie.release_date?.slice(0, 4)
  const fav = isFavorite(movie.id)
  const watched = isWatched(movie.id)

  const onFav = useCallback((e) => {
    e.preventDefault(); e.stopPropagation()
    toggleFavorite(movie)
  }, [toggleFavorite, movie])

  const onWatched = useCallback((e) => {
    e.preventDefault(); e.stopPropagation()
    toggleWatched(movie.id)
  }, [toggleWatched, movie.id])

  if (listView) {
    return (
      <Link to={`/movie/${movie.id}`} className={styles.listCard} ref={ref}
        style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(16px)', transition: 'opacity .4s, transform .4s' }}>
        <div className={styles.listPoster}>
          {poster && !imgErr
            ? <img src={poster} alt={movie.title} onError={() => setImgErr(true)} />
            : <PosterPlaceholder title={movie.title} id={movie.id} />}
        </div>
        <div className={styles.listInfo}>
          <div className={styles.listTop}>
            <h3 className={styles.listTitle}>{movie.title}</h3>
            <span className={styles.year}>{year}</span>
          </div>
          <p className={styles.listOverview}>{movie.overview}</p>
          <div className={styles.listMeta}>
            <StarRating score={movie.vote_average || 0} />
            <span className={styles.score}>{(movie.vote_average || 0).toFixed(1)}</span>
          </div>
        </div>
        <div className={styles.listActions}>
          <button className={`${styles.iconBtn} ${fav ? styles.active : ''}`} onClick={onFav} title={fav ? 'Remove' : 'Favorite'}>
            {fav ? '♥' : '♡'}
          </button>
          <button className={`${styles.iconBtn} ${watched ? styles.watchedActive : ''}`} onClick={onWatched} title={watched ? 'Unmark' : 'Mark watched'}>
            {watched ? '✓' : '○'}
          </button>
        </div>
      </Link>
    )
  }

  return (
    <Link to={`/movie/${movie.id}`} className={`${styles.card} ${watched ? styles.watched : ''}`} ref={ref}
      style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(24px)', transition: 'opacity .5s, transform .5s' }}>
      <div className={styles.poster}>
        {poster && !imgErr
          ? <img src={poster} alt={movie.title} loading="lazy" onError={() => setImgErr(true)} />
          : <PosterPlaceholder title={movie.title} id={movie.id} />}
        <div className={styles.overlay}>
          <p className={styles.overviewSnippet}>{movie.overview?.slice(0, 120)}…</p>
          <div className={styles.overlayActions}>
            <button className={`${styles.iconBtn} ${fav ? styles.active : ''}`} onClick={onFav}>
              {fav ? '♥' : '♡'}
            </button>
            <button className={`${styles.iconBtn} ${watched ? styles.watchedActive : ''}`} onClick={onWatched}>
              {watched ? '✓' : '○'}
            </button>
          </div>
        </div>
        {watched && <div className={styles.watchedBadge}>Watched</div>}
      </div>
      <div className={styles.info}>
        <h3 className={styles.title}>{movie.title}</h3>
        <div className={styles.meta}>
          <span className={styles.year}>{year}</span>
          <span className={styles.dot}>·</span>
          <span className={styles.score}>★ {(movie.vote_average || 0).toFixed(1)}</span>
        </div>
      </div>
    </Link>
  )
})

export default MovieCard
