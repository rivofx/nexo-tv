import React, { useState, useEffect } from "react";
import { useParams, Link }            from "react-router-dom";
import {
  getTvShowDetails,
  getTvRecommendations,
  getTvReviews,
  getTvTrailer,
} from "../services/tmdbService";
import SeasonDetails from "./TV/SeasonDetails";
import "../styles/TvShowDetails.css";

const TvShowDetails = () => {
  const { id } = useParams();
  const [tvShowDetails,   setTvShowDetails]   = useState(null);
  const [activeTab,       setActiveTab]       = useState("seasons");
  const [seasonTab,       setSeasonTab]       = useState("");
  const [suggestedShows,  setSuggestedShows]  = useState([]);
  const [tvReviews,       setTvReviews]       = useState([]);
  const [trailerKey,      setTrailerKey]      = useState(null);

  /* ── fetch on mount / id change ── */
  useEffect(() => {
    (async () => {
      try {
        const details = await getTvShowDetails(id);
        setTvShowDetails(details);
        const reviews = await getTvReviews(id);
        setTvReviews(reviews.results || []);
        const trailer = await getTvTrailer(id);
        setTrailerKey(trailer);
      } catch (_) {}
    })();
  }, [id]);

  /* ── lazy-load suggestions ── */
  useEffect(() => {
    if (activeTab !== "suggest") return;
    (async () => {
      try {
        const recs = await getTvRecommendations(id);
        setSuggestedShows(recs.results || []);
      } catch (_) {}
    })();
  }, [id, activeTab]);

  if (!tvShowDetails)
    return <div className="loading">Loading…</div>;

  const {
    name,
    first_air_date,
    genres      = [],
    overview,
    vote_average,
    created_by  = [],
    backdrop_path,
    tagline,
    number_of_seasons,
    number_of_episodes,
    seasons     = [],
    images,
    credits,
  } = tvShowDetails;

  const year        = first_air_date?.substring(0, 4);
  const rating      = Math.round(vote_average * 10);
  const creatorList = created_by.map(c => c.name).join(", ");

  return (
    <div>
      {/* ── Backdrop ── */}
      <div
        className="banner-details"
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original/${backdrop_path})` }}
      />

      {/* ── Main content ── */}
      <div className="media-content">

        {/* Tagline */}
        {tagline && <p className="tagline">"{tagline}"</p>}

        {/* Genre chips + meta */}
        <div className="details">
          <p>
            {genres.map(g => (
              <span key={g.id} className="genre">{g.name}</span>
            ))}

            {year            && <><span className="dot">•</span><span className="date">{year}</span></>}
            {rating > 0      && <><span className="dot">•</span><span className="date" style={{color:"#46d369",fontWeight:700}}>{rating}%</span></>}
            {number_of_seasons   && <><span className="dot">•</span><span className="date">{number_of_seasons} Season{number_of_seasons > 1 ? "s" : ""}</span></>}
            {number_of_episodes  && <><span className="dot">•</span><span className="date">{number_of_episodes} Episodes</span></>}
            {creatorList         && <><span className="dot">•</span><span className="date">Created by {creatorList}</span></>}
          </p>
        </div>

        {/* Action buttons */}
        <div className="media-actions">
          <Link to={`/player/${id}?e=1&s=1`}>
            <button className="primary">
              <i className="fa-solid fa-play" />
              <p>Play S1 E1</p>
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

          {/* Show title logo from TMDB */}
          {images?.logos?.length > 0 && (
            <div className="logo-container">
              <img
                src={`https://image.tmdb.org/t/p/original/${images.logos[0].file_path}`}
                alt={`${name} logo`}
                draggable="false"
              />
            </div>
          )}
        </div>

        {/* Overview */}
        {overview && <p className="overview">{overview}</p>}

        {/* ── Tab bar ── */}
        <div className="tab-buttons">
          {[
            { key: "seasons",  label: "Seasons"        },
            { key: "suggest",  label: "Recommendations" },
            { key: "cast",     label: "Series Cast"     },
            { key: "reviews",  label: "Reviews"         },
          ].map(t => (
            <button
              key={t.key}
              className={`tab-button${activeTab === t.key ? " active" : ""}`}
              onClick={() => setActiveTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ── Seasons ── */}
        {activeTab === "seasons" && (
          <div>
            <div className="season-tab-buttons">
              {seasons.map(s => (
                <button
                  key={s.season_number}
                  className={`season-tab-button${seasonTab === `season${s.season_number}` ? " active" : ""}`}
                  onClick={() => setSeasonTab(`season${s.season_number}`)}
                >
                  {s.season_number === 0 ? "Specials" : `Season ${s.season_number}`}
                </button>
              ))}
            </div>

            {seasons.map(s => (
              <div
                key={s.season_number}
                style={{ display: seasonTab === `season${s.season_number}` ? "block" : "none" }}
              >
                <SeasonDetails tvShowId={id} seasonNumber={s.season_number} />
              </div>
            ))}
          </div>
        )}

        {/* ── Recommendations ── */}
        {activeTab === "suggest" && (
          <div className="castul">
            {suggestedShows.slice(0, 12).map(tv => (
              <Link to={`/tv/${tv.id}`} key={tv.id}>
                <img
                  className="cast-poster"
                  src={`https://image.tmdb.org/t/p/w300/${tv.poster_path}`}
                  alt={tv.name}
                />
              </Link>
            ))}
          </div>
        )}

        {/* ── Cast ── */}
        {activeTab === "cast" && (
          <ul className="castul">
            {(credits?.cast || []).slice(0, 12).map(member => (
              <li key={member.id}>
                <img
                  className="cast-poster"
                  src={`https://image.tmdb.org/t/p/w185/${member.profile_path}`}
                  alt={member.name}
                  draggable="false"
                />
              </li>
            ))}
          </ul>
        )}

        {/* ── Reviews ── */}
        {activeTab === "reviews" && (
          <ul className="reviews-list">
            {tvReviews.length === 0 && (
              <p style={{color:"#737373",fontSize:"0.85rem"}}>No reviews yet.</p>
            )}
            {tvReviews.map(r => (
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

export default TvShowDetails;
