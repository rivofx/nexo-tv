import React, { useState, useEffect } from 'react';
import { getTrendingMovies }          from '../services/tmdbService';
import { Link }                       from 'react-router-dom';
import '../styles/Banner.css';

const Banner = () => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const movies = await getTrendingMovies();
        // Pick first movie that has an English backdrop + English logo
        const pick = movies.find(m =>
          m.backdrop_path &&
          m.images?.logos?.some(l => l.iso_639_1 === 'en')
        ) || movies[0];
        setMovie(pick);
      } catch (_) {}
    })();
  }, []);

  const formatTime = (min) => {
    if (!min) return '';
    return `${Math.floor(min / 60)}h ${min % 60}m`;
  };

  // English logo first, fall back to any logo
  const logo = movie?.images?.logos?.find(l => l.iso_639_1 === 'en')
            || movie?.images?.logos?.[0];

  const rating  = movie ? Math.round(movie.vote_average * 10) : 0;
  const year    = movie?.release_date?.substring(0, 4);
  const runtime = formatTime(movie?.runtime);

  return (
    <section className="banner" id="home">
      <div className="banner-card">

        {/* Backdrop image */}
        {movie && (
          <div className="banner-img-wrapper">
            <img
              className="banner-img"
              src={`https://image.tmdb.org/t/p/w1280/${movie.backdrop_path}`}
              alt={movie.title || movie.name}
              draggable="false"
            />
          </div>
        )}

        {/* Content */}
        <div className="card-content">

          {/* English logo OR title text */}
          {logo ? (
            <div className="banner-logo-wrap">
              <img
                className="banner-logo-img"
                src={`https://image.tmdb.org/t/p/w500/${logo.file_path}`}
                alt={movie.title}
                draggable="false"
              />
            </div>
          ) : (
            <h1 className="banner-title">{movie?.title || movie?.name}</h1>
          )}

          {/* Meta row */}
          <div className="banner-meta">
            {rating > 0 && (
              <span className="banner-rating">
                <i className="fas fa-heart" /> {rating}%
              </span>
            )}
            {year    && <span className="banner-year">{year}</span>}
            {runtime && <span className="banner-runtime">{runtime}</span>}
          </div>

          {/* Action buttons */}
          <div className="banner-actions">
            <Link to={movie ? `/player/${movie.id}` : '/'} className="banner-btn banner-btn-play">
              <i className="fa-solid fa-play" /> Watch Now
            </Link>
            <Link to={movie ? `/movie/${movie.id}` : '/'} className="banner-btn banner-btn-info">
              <i className="fa-solid fa-circle-info" /> More Info
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
