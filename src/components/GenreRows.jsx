import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getMoviesByGenre } from '../services/tmdbService';
import '../styles/GenreRows.css';

/* TMDB genre IDs for the most popular genres */
const GENRES = [
  { id: 28,    name: 'Action',      emoji: '💥' },
  { id: 35,    name: 'Comedy',      emoji: '😂' },
  { id: 27,    name: 'Horror',      emoji: '👻' },
  { id: 878,   name: 'Sci-Fi',      emoji: '🚀' },
  { id: 10749, name: 'Romance',     emoji: '❤️' },
  { id: 53,    name: 'Thriller',    emoji: '🔪' },
  { id: 12,    name: 'Adventure',   emoji: '🗺️' },
  { id: 16,    name: 'Animation',   emoji: '🎨' },
  { id: 18,    name: 'Drama',       emoji: '🎭' },
  { id: 14,    name: 'Fantasy',     emoji: '🧙' },
  { id: 80,    name: 'Crime',       emoji: '🕵️' },
  { id: 99,    name: 'Documentary', emoji: '🎬' },
];

const GenreRow = ({ genre }) => {
  const [movies, setMovies] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const rowRef = useRef(null);
  const observed = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !observed.current) {
          observed.current = true;
          getMoviesByGenre(genre.id, 1)
            .then(data => { setMovies((data.results || data).slice(0, 20)); setLoaded(true); })
            .catch(() => setLoaded(true));
        }
      },
      { rootMargin: '200px' }
    );
    if (rowRef.current) observer.observe(rowRef.current);
    return () => observer.disconnect();
  }, [genre.id]);

  return (
    <div className="genre-section">
      <div className="genre-section-header">
        <h2 className="genre-title">
          <span className="genre-emoji">{genre.emoji}</span>
          {genre.name}
        </h2>
      </div>

      <div className="genre-row" ref={rowRef}>
        {!loaded
          ? Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="genre-card skeleton" />
            ))
          : movies.map(movie => (
              <Link to={`/movie/${movie.id}`} key={movie.id} className="genre-card-link">
                <div className="genre-card">
                  {movie.poster_path
                    ? <img
                        src={`https://image.tmdb.org/t/p/w185/${movie.poster_path}`}
                        alt={movie.title}
                        loading="lazy"
                      />
                    : <div className="genre-card-no-img"><i className="fa-solid fa-film" /></div>
                  }
                  <div className="genre-card-overlay">
                    <i className="fa-solid fa-circle-play" />
                  </div>
                </div>
              </Link>
            ))
        }
      </div>
    </div>
  );
};

const GenreRows = () => (
  <section className="genre-rows-section" id="genres">
    <div className="genre-rows-title-bar">
      <h1 className="genre-rows-main-title">Browse Movies <i className="fa-solid fa-sliders" /></h1>
    </div>
    {GENRES.map(g => <GenreRow key={g.id} genre={g} />)}
  </section>
);

export default GenreRows;
