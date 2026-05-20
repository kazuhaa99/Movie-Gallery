import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'

const MovieContext = createContext(null)

const STORAGE_KEY = 'cinema_favorites'
const WATCHED_KEY = 'cinema_watched'

function loadFromStorage(key) {
  try { return JSON.parse(localStorage.getItem(key)) || [] }
  catch { return [] }
}

const initialState = {
  favorites: loadFromStorage(STORAGE_KEY),
  watchedIds: loadFromStorage(WATCHED_KEY),
  searchQuery: '',
  activeGenre: null,
  viewMode: 'grid', // 'grid' | 'list'
  sortBy: 'popularity',
  notification: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVORITE': {
      const exists = state.favorites.some(f => f.id === action.movie.id)
      const favorites = exists
        ? state.favorites.filter(f => f.id !== action.movie.id)
        : [...state.favorites, action.movie]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
      return { ...state, favorites,
        notification: { msg: exists ? 'Removed from favorites' : 'Added to favorites', type: exists ? 'info' : 'success' }
      }
    }
    case 'TOGGLE_WATCHED': {
      const exists = state.watchedIds.includes(action.id)
      const watchedIds = exists
        ? state.watchedIds.filter(i => i !== action.id)
        : [...state.watchedIds, action.id]
      localStorage.setItem(WATCHED_KEY, JSON.stringify(watchedIds))
      return { ...state, watchedIds,
        notification: { msg: exists ? 'Marked as unwatched' : 'Marked as watched', type: 'info' }
      }
    }
    case 'SET_SEARCH': return { ...state, searchQuery: action.query, activeGenre: null }
    case 'SET_GENRE': return { ...state, activeGenre: action.genre, searchQuery: '' }
    case 'SET_VIEW': return { ...state, viewMode: action.mode }
    case 'SET_SORT': return { ...state, sortBy: action.sort }
    case 'CLEAR_NOTIFICATION': return { ...state, notification: null }
    default: return state
  }
}

export function MovieProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    if (state.notification) {
      const t = setTimeout(() => dispatch({ type: 'CLEAR_NOTIFICATION' }), 3000)
      return () => clearTimeout(t)
    }
  }, [state.notification])

  const toggleFavorite = useCallback((movie) => dispatch({ type: 'TOGGLE_FAVORITE', movie }), [])
  const toggleWatched = useCallback((id) => dispatch({ type: 'TOGGLE_WATCHED', id }), [])
  const setSearch = useCallback((query) => dispatch({ type: 'SET_SEARCH', query }), [])
  const setGenre = useCallback((genre) => dispatch({ type: 'SET_GENRE', genre }), [])
  const setView = useCallback((mode) => dispatch({ type: 'SET_VIEW', mode }), [])
  const setSort = useCallback((sort) => dispatch({ type: 'SET_SORT', sort }), [])

  const isFavorite = useCallback((id) => state.favorites.some(f => f.id === id), [state.favorites])
  const isWatched = useCallback((id) => state.watchedIds.includes(id), [state.watchedIds])

  return (
    <MovieContext.Provider value={{
      ...state,
      toggleFavorite, toggleWatched,
      setSearch, setGenre, setView, setSort,
      isFavorite, isWatched
    }}>
      {children}
    </MovieContext.Provider>
  )
}

export const useMovies = () => {
  const ctx = useContext(MovieContext)
  if (!ctx) throw new Error('useMovies must be used within MovieProvider')
  return ctx
}
