import React, { useState, useEffect } from "react";
import { useParams, Link }            from "react-router-dom";
import {
  getMovieDetails,
  getMovieTrailer,
  getMovieRecommendations,
  getMovieReviews,
} from "../services/tmdbService";
import "../styles/MovieDetails.css";

const MovieDetails = () => {
  const { id } = useParams();
  const [movieDetails,    setMovieDetails]    = useState(null);
  const [trailerKey,      setTrailerKey]      = useState(null);
  const [suggestedMovies, setSuggestedMovies] = useState([]);
  const [movieReviews,    setMovieReviews]    = useState([]);
  const [activeTab,       setActiveTab]       = useState("suggested");

  useEffect(() => {
    (async () => {
      try {
        const details = await getMovieDetails(id);
        setMovieDetails(details);
        const trailer = await getMovieTrailer(id);
        setTrailerKey(trailer);
        const reviews = await getMovieReviews(id);
        setMovieReviews(reviews.results || []);
      } catch (_) {}
    })();
  }, [id]);

  useEffect(() => {
    if (activeTab !== "suggested") return;
    (async () => {
      try {
        const recs = await getMovieRecommendations(id);
        setSuggestedMovies(recs.results || []);
      } catch (_) {}
    })();
  }, [id, activeTab]);

  if (!movieDetails) return <div className="loading">Loading…</div>;

  const {
    title,
    release_date,
    runtime,
    genres      = [],
    overview,
    vote_average,
    budget,
    revenue,
    images,
    credits,
    backdrop_path,
    tagline,
  } = movieDetails;

  const year    = release_date?.substring(0, 4);
  const rating  = Math.round(vote_average * 10);
  const hrs     = Math.floor(runtime / 60);
  const mins    = runtime % 60;
  const runtime_fmt = runtime ? `${hrs}h ${mins}m` : null;

  const fmtCurrency = (n) =>
    n ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }) : null;

  // English logo first
  const logo = images?.logos?.find(l => l.iso_639_1 === 'en') || images?.logos?.[0];

  const TABS = [
    { key: "suggested", label: "Recommendations" },
    { key: "cast",      label: "Top Cast"         },
    { key: "reviews",   label: "Reviews"          },
  ];

  return (
    <div>
      {/* ── Fixed backdrop ── */}
      <div
        className="banner-details"
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original/${backdrop_path})` }}
      />

      {/* ── Content panel ── */}
      <div className="media-content">

        {/* Tagline */}
        {tagline && <p className="tagline">"{tagline}"</p>}

        {/* Genre chips + meta row */}
        <div className="details">
          <p>
            {genres.map(g => (
              <span key={g.id} className="genre">{g.name}</span>
            ))}
            {year         && <><span className="dot">•</span><span className="date">{year}</span></>}
            {rating > 0   && <><span className="dot">•</span><span className="date" style={{color:"#46d369",fontWeight:700}}>{rating}%</span></>}
            {runtime_fmt  && <><span className="dot">•</span><span className="date">{runtime_fmt}</span></>}
            {fmtCurrency(budget)  && <><span className="dot">•</span><span className="date">Budget: {fmtCurrency(budget)}</span></>}
            {fmtCurrency(revenue) && <><span className="dot">•</span><span className="date">Revenue: {fmtCurrency(revenue)}</span></>}
          </p>
        </div>

        {/* Action buttons + logo */}
        <div className="media-actions">
          <Link to={`/player/${id}`}>
            <button className="primary">
              <i className="fa-solid fa-play" />
              <p>Play</p>
            </button>
          </Link>

          {trailerKey && (
            <a
              href={`https://www.youtube.com/watch?v=${trailerKey}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="secondary">
                <i className="fa-solid fa-film" />
                <p>Trailer</p>
              </button>
            </a>
          )}

          {/* English title logo */}
          {logo && (
            <div className="logo-container">
              <img
                src={`https://image.tmdb.org/t/p/w300/${logo.file_path}`}
                alt={`${title} logo`}
                draggable="false"
              />
            </div>
          )}
        </div>

        {/* Overview */}
        {overview && <p className="overview">{overview}</p>}

        {/* ── Tab bar ── */}
        <div className="tab-buttons">
          {TABS.map(t => (
            <button
              key={t.key}
              className={`tab-button${activeTab === t.key ? " active" : ""}`}
              onClick={() => setActiveTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ── Recommendations ── */}
        {activeTab === "suggested" && (
          <div className="castul">
            {suggestedMovies.slice(0, 12).map(m => (
              <Link to={`/movie/${m.id}`} key={m.id}>
                <img
                  className="cast-poster"
                  src={`https://image.tmdb.org/t/p/w300/${m.poster_path}`}
                  alt={m.title}
                />
              </Link>
            ))}
          </div>
        )}

        {/* ── Cast ── */}
        {activeTab === "cast" && (
          <ul className="castul">
            {(credits?.cast || []).slice(0, 12).map(c => (
              <li key={c.id}>
                <img
                  className="cast-poster"
                  src={`https://image.tmdb.org/t/p/w185/${c.profile_path}`}
                  alt={c.name}
                  draggable="false"
                />
              </li>
            ))}
          </ul>
        )}

        {/* ── Reviews ── */}
        {activeTab === "reviews" && (
          <ul className="reviews-list">
            {movieReviews.length === 0 && (
              <p style={{color:"#737373",fontSize:"0.85rem"}}>No reviews yet.</p>
            )}
            {movieReviews.map(r => (
              <li key={r.id} className="review">
                <p>Review by {r.author}</p>
                <p>{r.content}</p>
              </li>
            ))}
          </ul>
        )}

      </div>
    </div>
  );
};

export default MovieDetails;
