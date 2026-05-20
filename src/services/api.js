
const BASE = 'https://api.themoviedb.org/3'
const IMG = 'https://image.tmdb.org/t/p'
const KEY = import.meta.env.VITE_TMDB_KEY

export const imgUrl = (path, size = 'w500') =>
  path ? `${IMG}/${size}${path}` : null

const MOCK_MOVIES = [
  { id: 1, title: 'Dune: Part Two', release_date: '2024-03-01', vote_average: 8.4, vote_count: 4812, genre_ids: [878, 12, 28], overview: 'Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family.', poster_path: null, backdrop_path: null, popularity: 98.4 },
  { id: 2, title: 'Oppenheimer', release_date: '2023-07-19', vote_average: 8.1, vote_count: 6200, genre_ids: [18, 36], overview: 'The story of J. Robert Oppenheimer\'s role in the development of the atomic bomb during World War II.', poster_path: null, backdrop_path: null, popularity: 87.2 },
  { id: 3, title: 'Poor Things', release_date: '2023-09-01', vote_average: 7.8, vote_count: 3100, genre_ids: [18, 35, 14], overview: 'Brought back to life by an unorthodox scientist, a young woman runs off with a lawyer on a whirlwind adventure across the continents.', poster_path: null, backdrop_path: null, popularity: 72.1 },
  { id: 4, title: 'Past Lives', release_date: '2023-01-21', vote_average: 8.0, vote_count: 2100, genre_ids: [18, 10749], overview: 'Two childhood friends in South Korea are separated and reunite over 24 years, reflecting on what could have been.', poster_path: null, backdrop_path: null, popularity: 65.3 },
  { id: 5, title: 'Killers of the Flower Moon', release_date: '2023-10-19', vote_average: 7.6, vote_count: 2850, genre_ids: [80, 18, 36], overview: 'Members of the Osage Nation are murdered under mysterious circumstances in the 1920s, and J. Edgar Hoover begins investigating the case.', poster_path: null, backdrop_path: null, popularity: 71.5 },
  { id: 6, title: 'The Zone of Interest', release_date: '2023-05-19', vote_average: 7.3, vote_count: 1450, genre_ids: [18, 36], overview: 'The commandant of Auschwitz, Rudolf Höss, and his wife Hedwig strive to build a dream life for their family in a house next to the concentration camp.', poster_path: null, backdrop_path: null, popularity: 55.8 },
  { id: 7, title: 'Saltburn', release_date: '2023-11-17', vote_average: 7.1, vote_count: 3800, genre_ids: [18, 53], overview: 'A student who forms a complicated friendship with a rich classmate when he is invited to spend the summer at his country estate.', poster_path: null, backdrop_path: null, popularity: 79.4 },
  { id: 8, title: 'Society of the Snow', release_date: '2024-01-04', vote_average: 7.9, vote_count: 2100, genre_ids: [18, 12], overview: 'A Uruguayan rugby team is stranded in the Andes after their charter plane crashes, facing extreme conditions to survive.', poster_path: null, backdrop_path: null, popularity: 68.1 },
  { id: 9, title: 'The Holdovers', release_date: '2023-10-27', vote_average: 7.8, vote_count: 1920, genre_ids: [18, 35], overview: 'A curmudgeonly teacher at a prep school is forced to spend the holidays with a troubled student who has nowhere to go.', poster_path: null, backdrop_path: null, popularity: 60.7 },
  { id: 10, title: 'Cabrini', release_date: '2024-03-08', vote_average: 7.6, vote_count: 820, genre_ids: [18, 36], overview: 'The story of an Italian immigrant who overcomes enormous obstacles in order to build a mission in 19th-century New York City.', poster_path: null, backdrop_path: null, popularity: 44.2 },
  { id: 11, title: 'Alien: Romulus', release_date: '2024-08-16', vote_average: 7.2, vote_count: 2600, genre_ids: [27, 878], overview: 'A group of young space colonists come face to face with the most terrifying life form in the universe.', poster_path: null, backdrop_path: null, popularity: 82.6 },
  { id: 12, title: 'Longlegs', release_date: '2024-07-12', vote_average: 6.3, vote_count: 1600, genre_ids: [27, 53], overview: 'FBI Agent Lee Harker is assigned to an unsolved murder case and discovers evidence of the occult.', poster_path: null, backdrop_path: null, popularity: 56.3 },
  { id: 13, title: 'A Quiet Place: Day One', release_date: '2024-06-28', vote_average: 7.0, vote_count: 2100, genre_ids: [27, 878], overview: 'Experience the day the world went quiet, from New York City.', poster_path: null, backdrop_path: null, popularity: 73.4 },
  { id: 14, title: 'Inside Out 2', release_date: '2024-06-14', vote_average: 7.7, vote_count: 4100, genre_ids: [16, 12, 18], overview: 'Follow Riley in her teenage years as new emotions join the headquarters of her mind.', poster_path: null, backdrop_path: null, popularity: 95.2 },
  { id: 15, title: 'The Substance', release_date: '2024-09-07', vote_average: 7.3, vote_count: 2800, genre_ids: [27, 878], overview: 'A faded celebrity takes a black market drug — a cell-replicating substance that temporarily creates a better, younger, more perfect version of herself.', poster_path: null, backdrop_path: null, popularity: 66.8 },
  { id: 16, title: 'Challengers', release_date: '2024-04-19', vote_average: 7.4, vote_count: 2300, genre_ids: [18, 10749], overview: 'A tennis player turned coach tries to resurrect her husband\'s career. Their lives become entangled with their former friend.', poster_path: null, backdrop_path: null, popularity: 69.2 },
  { id: 17, title: 'Civil War', release_date: '2024-04-12', vote_average: 7.1, vote_count: 2700, genre_ids: [28, 18], overview: 'A group of journalists travel across war-torn America in the near future, risking their lives to document the chaos.', poster_path: null, backdrop_path: null, popularity: 74.5 },
  { id: 18, title: 'Furiosa: A Mad Max Saga', release_date: '2024-05-24', vote_average: 7.6, vote_count: 2900, genre_ids: [28, 12], overview: 'The origin story of Furiosa and how she came to be taken from her home by Warlord Dementus.', poster_path: null, backdrop_path: null, popularity: 78.3 },
]

const GENRES = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
  80: 'Crime', 18: 'Drama', 10751: 'Family', 14: 'Fantasy',
  36: 'History', 27: 'Horror', 10402: 'Music', 9648: 'Mystery',
  10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie', 53: 'Thriller',
  10752: 'War', 37: 'Western'
}

async function tmdbFetch(endpoint, params = {}) {
  if (!KEY) return null
  const url = new URL(`${BASE}${endpoint}`)
  url.searchParams.set('api_key', KEY)
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))
  const res = await fetch(url)
  if (!res.ok) return null
  return res.json()
}

export async function fetchPopular(page = 1) {
  const data = await tmdbFetch('/movie/popular', { page })
  if (data) return { results: data.results, total_pages: data.total_pages }
  // mock fallback
  return { results: MOCK_MOVIES.slice(0, 12), total_pages: 1 }
}

export async function fetchSearch(query, page = 1) {
  const data = await tmdbFetch('/search/movie', { query, page })
  if (data) return { results: data.results, total_pages: data.total_pages }
  const q = query.toLowerCase()
  const filtered = MOCK_MOVIES.filter(m => m.title.toLowerCase().includes(q))
  return { results: filtered, total_pages: 1 }
}

export async function fetchMovie(id) {
  const data = await tmdbFetch(`/movie/${id}`, { append_to_response: 'credits,similar,videos' })
  if (data) return data
  const m = MOCK_MOVIES.find(m => m.id === Number(id))
  if (!m) return null
  return {
    ...m,
    genres: m.genre_ids.map(id => ({ id, name: GENRES[id] || 'Unknown' })),
    runtime: 120,
    tagline: '',
    credits: { cast: [], crew: [] },
    similar: { results: MOCK_MOVIES.filter(x => x.id !== m.id).slice(0, 4) },
    videos: { results: [] }
  }
}

export async function fetchByGenre(genreId, page = 1) {
  const data = await tmdbFetch('/discover/movie', { with_genres: genreId, sort_by: 'popularity.desc', page })
  if (data) return { results: data.results, total_pages: data.total_pages }
  const filtered = MOCK_MOVIES.filter(m => m.genre_ids.includes(Number(genreId)))
  return { results: filtered, total_pages: 1 }
}

export async function fetchTrending() {
  const data = await tmdbFetch('/trending/movie/week')
  if (data) return data.results.slice(0, 6)
  return MOCK_MOVIES.slice(0, 6)
}

export { GENRES }
