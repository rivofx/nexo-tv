import React, { useState, useEffect, useRef } from 'react';
import { searchMedia, getMoviesByGenre } from '../services/tmdbService';
import { Link, useLocation }              from 'react-router-dom';
import '../styles/Search.css';

/* Curated genre shelf shown before user types */
const GENRE_SHELVES = [
  { id: 28,    label: 'Action',      emoji: '💥' },
  { id: 35,    label: 'Comedy',      emoji: '😂' },
  { id: 27,    label: 'Horror',      emoji: '👻' },
  { id: 10749, label: 'Romance',     emoji: '❤️' },
  { id: 878,   label: 'Sci-Fi',      emoji: '🚀' },
  { id: 18,    label: 'Drama',       emoji: '🎭' },
  { id: 16,    label: 'Animation',   emoji: '🎨' },
  { id: 53,    label: 'Thriller',    emoji: '🔪' },
  { id: 12,    label: 'Adventure',   emoji: '🗺️' },
  { id: 80,    label: 'Crime',       emoji: '🕵️' },
];

const PosterCard = ({ item, type = 'movie' }) => {
  const to    = type === 'movie' ? `/movie/${item.id}` : `/tv/${item.id}`;
  const title = item.title || item.name;
  const img   = item.poster_path
    ? `https://image.tmdb.org/t/p/w342/${item.poster_path}`
    : null;

  return (
    <Link to={to} className="sp-card">
      <div className="sp-card-img">
        {img
          ? <img src={img} alt={title} draggable="false" />
          : <div className="sp-card-placeholder">{title?.[0]}</div>
        }
        <div className="sp-card-overlay">
          <i className="fa-solid fa-circle-play" />
        </div>
      </div>
      <p className="sp-card-title">{title}</p>
    </Link>
  );
};

const GenreShelf = ({ genre }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    getMoviesByGenre(genre.id, 1).then(r => setMovies((r || []).slice(0, 8))).catch(() => {});
  }, [genre.id]);

  if (!movies.length) return null;

  return (
    <div className="sp-shelf">
      <h2 className="sp-shelf-title">
        <span className="sp-shelf-emoji">{genre.emoji}</span>
        {genre.label}
      </h2>
      <div className="sp-shelf-row">
        {movies.map(m => <PosterCard key={m.id} item={m} type="movie" />)}
      </div>
    </div>
  );
};

const SearchPage = () => {
  const [query,         setQuery]         = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading,       setLoading]       = useState(false);
  const location  = useLocation();
  const inputRef  = useRef(null);

  /* Auto-focus input */
  useEffect(() => { inputRef.current?.focus(); }, []);

  /* URL param */
  useEffect(() => {
    const p = new URLSearchParams(location.search).get('search');
    if (p) setQuery(p);
  }, [location.search]);

  /* Live search */
  useEffect(() => {
    if (!query.trim()) { setSearchResults([]); return; }
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const r = await searchMedia(query);
        setSearchResults(r || []);
      } catch (_) {}
      finally { setLoading(false); }
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  const showGenres = !query.trim();

  return (
    <div className="sp-page">
      {/* ── Search bar ── */}
      <div className="sp-bar">
        <Link to="/" className="sp-back" title="Home">
          <i className="fas fa-arrow-left" />
        </Link>
        <div className="sp-input-wrap">
          <i className="fas fa-magnifying-glass sp-input-icon" />
          <input
            ref={inputRef}
            className="sp-input"
            type="text"
            placeholder="Search for movies and TV shows…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {query && (
            <button className="sp-clear" onClick={() => setQuery('')}>
              <i className="fas fa-xmark" />
            </button>
          )}
        </div>
      </div>

      <div className="sp-body">
        {/* ── Loading ── */}
        {loading && (
          <div className="sp-status">
            <i className="fas fa-spinner fa-spin" /> Searching…
          </div>
        )}

        {/* ── Search results ── */}
        {!loading && !showGenres && (
          <>
            {searchResults.length === 0 ? (
              <div className="sp-status">
                No results for "<strong>{query}</strong>"
              </div>
            ) : (
              <>
                <p className="sp-result-count">
                  {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{query}"
                </p>
                <div className="sp-results-grid">
                  {searchResults.map(m => (
                    <PosterCard
                      key={m.id}
                      item={m}
                      type={m.media_type === 'tv' ? 'tv' : 'movie'}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* ── Genre shelves (shown when no query) ── */}
        {showGenres && (
          <div className="sp-genres">
            <p className="sp-genres-label">Browse by Genre</p>
            {GENRE_SHELVES.map(g => <GenreShelf key={g.id} genre={g} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
