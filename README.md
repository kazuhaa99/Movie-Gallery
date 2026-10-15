# Cinéma: Movie Gallery

A single-page movie catalogue built with React and Vite. Browse trending and popular films from TMDB, filter them by genre, search, and keep a personal list of favourites.

![Cinéma home page](docs/screenshot.png)

## Features

- **Discover page** with a rotating hero carousel of featured films
- **Genre filter**, sorting (popularity, rating, year, title) and grid/list view toggle
- **Live search** with a debounced input (`useDebounce`)
- **Movie detail page** with tagline, overview, rating, runtime and genres
- **Favourites and "watched" lists** saved in `localStorage` through React Context
- Toast notifications and a custom 404 page
- **Works without an API key**: if `VITE_TMDB_KEY` is not set, the app uses built-in mock data

## Tech stack

- React 18, React Router 6
- Vite 5
- CSS Modules
- [TMDB API](https://developer.themoviedb.org/docs)

## Getting started

Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/kazuhaa99/Movie-Gallery.git
cd Movie-Gallery
npm install

# optional: real data from TMDB
cp .env.example .env    # then set VITE_TMDB_KEY=<your TMDB v3 API key>

npm run dev             # http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview
```

## Deployment

The repository includes `vercel.json` with an SPA rewrite, so it can be imported into [Vercel](https://vercel.com/new) as is. Add `VITE_TMDB_KEY` under *Project Settings → Environment Variables*.

> Note: `VITE_*` variables are embedded in the client bundle at build time. A TMDB v3 key is a read-only public key, so this is acceptable for a demo.

## Project structure

```
src/
├── components/      # Navbar, Hero, GenreBar, MovieCard, Notification
├── context/         # MovieContext: favourites and watched list (localStorage)
├── hooks/           # useFetch, useDebounce, useForm, useModal, useInView, usePagination
├── pages/           # Home, Search, MovieDetail, Favorites, NotFound
├── services/api.js  # TMDB client with mock-data fallback
├── App.jsx          # Routes
└── main.jsx         # Entry point
```

## License

[MIT](LICENSE)
