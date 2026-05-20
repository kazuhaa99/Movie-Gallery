import { useCallback, memo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { fetchMovie, imgUrl } from '../services/api'
import { useFetch } from '../hooks'
import { useMovies } from '../context/MovieContext'
import MovieCard from '../components/MovieCard'
import styles from './MovieDetail.module.css'

const CastCard = memo(function CastCard({ person }) {
  const photo = imgUrl(person.profile_path, 'w185')
  return (
    <div className={styles.castCard}>
      <div className={styles.castPhoto}>
        {photo
          ? <img src={photo} alt={person.name} loading="lazy" />
          : <div className={styles.castPlaceholder}>{person.name?.[0]}</div>}
      </div>
      <div className={styles.castName}>{person.name}</div>
      <div className={styles.castRole}>{person.character}</div>
    </div>
  )
})

function StatBar({ label, value, max = 10 }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statLabel}>{label}</span>
      <div className={styles.statBar}><div className={styles.statFill} style={{ width: `${(value / max) * 100}%` }} /></div>
      <span className={styles.statVal}>{typeof value === 'number' ? value.toFixed(1) : value}</span>
    </div>
  )
}

export default function MovieDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toggleFavorite, toggleWatched, isFavorite, isWatched } = useMovies()

  const { data: movie, loading, error } = useFetch(
    useCallback(() => fetchMovie(id), [id])
  )

  if (loading) return (
    <div className={styles.loading}>
      <div className={styles.spinner} />
      <span>Loading…</span>
    </div>
  )

  if (error || !movie) return (
    <div className={styles.error}>
      <h2>Film not found</h2>
      <Link to="/" className={styles.backLink}>← Back to gallery</Link>
    </div>
  )

  const backdrop = imgUrl(movie.backdrop_path, 'original')
  const poster = imgUrl(movie.poster_path, 'w500')
  const fav = isFavorite(movie.id)
  const watched = isWatched(movie.id)
  const director = movie.credits?.crew?.find(c => c.job === 'Director')
  const cast = movie.credits?.cast?.slice(0, 8) || []
  const similar = movie.similar?.results?.slice(0, 4) || []
  const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : null
  const trailer = movie.videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube')

  return (
    <div className={styles.page}>
      {/* Backdrop */}
      <div className={styles.backdropWrap}>
        {backdrop && <img src={backdrop} alt="" className={styles.backdrop} />}
        <div className={styles.backdropFade} />
      </div>

      <button onClick={() => navigate(-1)} className={styles.back}>← Back</button>

      <div className={styles.main}>
        {/* Poster */}
        <div className={styles.posterWrap}>
          {poster
            ? <img src={poster} alt={movie.title} className={styles.poster} />
            : <div className={styles.posterFallback}>{movie.title?.[0]}</div>}
        </div>

        {/* Info */}
        <div className={styles.info}>
          {movie.tagline && <p className={styles.tagline}>{movie.tagline}</p>}
          <h1 className={styles.title}>{movie.title}</h1>

          <div className={styles.chips}>
            {movie.release_date && <span className={styles.chip}>{movie.release_date.slice(0, 4)}</span>}
            {runtime && <span className={styles.chip}>{runtime}</span>}
            {movie.genres?.map(g => <span key={g.id} className={styles.chip}>{g.name}</span>)}
          </div>

          <div className={styles.scores}>
            <div className={styles.score}>
              <span className={styles.scoreNum}>{(movie.vote_average || 0).toFixed(1)}</span>
              <span className={styles.scoreLabel}>TMDb Score</span>
            </div>
            <div className={styles.score}>
              <span className={styles.scoreNum}>{(movie.vote_count || 0).toLocaleString()}</span>
              <span className={styles.scoreLabel}>Votes</span>
            </div>
            {director && (
              <div className={styles.score}>
                <span className={styles.scoreNum} style={{ fontSize: '1rem' }}>{director.name}</span>
                <span className={styles.scoreLabel}>Director</span>
              </div>
            )}
          </div>

          <p className={styles.overview}>{movie.overview}</p>

          <StatBar label="Rating" value={movie.vote_average || 0} max={10} />
          <StatBar label="Popularity" value={Math.min(movie.popularity || 0, 100)} max={100} />

          <div className={styles.actions}>
            <button
              className={`${styles.btn} ${fav ? styles.btnActive : ''}`}
              onClick={() => toggleFavorite(movie)}
            >
              {fav ? '♥ Saved' : '♡ Save'}
            </button>
            <button
              className={`${styles.btn} ${styles.btnSecondary} ${watched ? styles.btnWatched : ''}`}
              onClick={() => toggleWatched(movie.id)}
            >
              {watched ? '✓ Watched' : '○ Mark Watched'}
            </button>
            {trailer && (
              <a
                href={`https://youtube.com/watch?v=${trailer.key}`}
                target="_blank" rel="noopener noreferrer"
                className={`${styles.btn} ${styles.btnTrailer}`}
              >▶ Trailer</a>
            )}
          </div>
        </div>
      </div>

      {/* Cast */}
      {cast.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Cast</h2>
          <div className={styles.castGrid}>
            {cast.map(p => <CastCard key={p.id} person={p} />)}
          </div>
        </section>
      )}

      {/* Similar */}
      {similar.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>You Might Also Like</h2>
          <div className={styles.similarGrid}>
            {similar.map(m => <MovieCard key={m.id} movie={m} />)}
          </div>
        </section>
      )}
    </div>
  )
}
