import { useState, useCallback, memo, useEffect } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useMovies } from '../context/MovieContext'
import { useDebounce } from '../hooks'
import styles from './Navbar.module.css'

const Navbar = memo(function Navbar() {
  const { setSearch, favorites } = useMovies()
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const debounced = useDebounce(query, 350)

  useEffect(() => {
    if (debounced.trim().length > 1) {
      setSearch(debounced)
      if (location.pathname !== '/search') navigate('/search')
    } else if (debounced === '') {
      setSearch('')
    }
  }, [debounced]) // eslint-disable-line

  const onSubmit = useCallback((e) => {
    e.preventDefault()
    if (query.trim()) {
      setSearch(query)
      if (location.pathname !== '/search') navigate('/search')
    }
  }, [query, setSearch, navigate, location.pathname])

  const onClear = () => { setQuery(''); setSearch('') }

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span className={styles.logoText}>CINÉMA</span>
        </Link>

        <div className={styles.links}>
          <NavLink to="/" end className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
            Discover
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
            Favorites
            {favorites.length > 0 && <span className={styles.badge}>{favorites.length}</span>}
          </NavLink>
        </div>

        <form onSubmit={onSubmit} className={`${styles.search} ${focused ? styles.focused : ''}`}>
          <span className={styles.searchIcon}>⌕</span>
          <input
            type="text"
            placeholder="Search films…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={styles.input}
            aria-label="Search movies"
          />
          {query && (
            <button type="button" onClick={onClear} className={styles.clearBtn} aria-label="Clear search">×</button>
          )}
        </form>
      </nav>
    </header>
  )
})

export default Navbar
