import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import '../styles/Player.css';
import { Link } from 'react-router-dom';

/* ── Server definitions ── */
const buildServers = (id, season, episode) => {
  const isTv = season && episode;
  if (isTv) {
    return [
      { name: 'MultiEmbed',  url: `https://multiembed.mov/?video_id=${id}&tmdb=1&s=${season}&e=${episode}` },
      { name: 'VidSrc Pro',  url: `https://vidsrc.pro/embed/tv/${id}/${season}/${episode}` },
      { name: 'VidSrc',      url: `https://vidsrc.xyz/embed/tv?tmdb=${id}&season=${season}&episode=${episode}` },
      { name: 'EmbedSu',     url: `https://embed.su/embed/tv/${id}/${season}/${episode}` },
      { name: 'AutoEmbed',   url: `https://autoembed.co/tv/tmdb/${id}-${season}-${episode}` },
    ];
  }
  return [
    { name: 'MultiEmbed',  url: `https://multiembed.mov/?video_id=${id}&tmdb=1` },
    { name: 'VidSrc Pro',  url: `https://vidsrc.pro/embed/movie/${id}` },
    { name: 'VidSrc',      url: `https://vidsrc.xyz/embed/movie?tmdb=${id}` },
    { name: 'EmbedSu',     url: `https://embed.su/embed/movie/${id}` },
    { name: 'AutoEmbed',   url: `https://autoembed.co/movie/tmdb/${id}` },
  ];
};

/* ── Auto-select: probe each server URL via a fetch with timeout ── */
const probeServer = (url, timeoutMs = 4000) =>
  new Promise((resolve) => {
    const controller = new AbortController();
    const timer = setTimeout(() => { controller.abort(); resolve(false); }, timeoutMs);
    fetch(url, { method: 'HEAD', mode: 'no-cors', signal: controller.signal })
      .then(() => { clearTimeout(timer); resolve(true); })
      .catch(() => { clearTimeout(timer); resolve(false); });
  });

const Player = () => {
  const { id: routeId } = useParams();
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const id       = queryParams.get('id') || routeId || '';
  const season   = queryParams.get('s') || '';
  const episode  = queryParams.get('e') || '';

  const servers = buildServers(id, season, episode);

  const [activeServer, setActiveServer]     = useState(null);   // null = probing
  const [probing, setProbing]               = useState(true);

  const [showServers, setShowServers]       = useState(false);
  const [isFullscreen, setIsFullscreen]     = useState(false);
  const playerRef = useRef(null);
  const toggleFullscreen = useCallback(() => {
    const el = playerRef.current;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (el.requestFullscreen) el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(!!(document.fullscreenElement || document.webkitFullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  const detailsUrl = season && episode ? `/tv/${id}` : `/movie/${id}`;
  const probed = useRef(false);

  const autoSelect = useCallback(async () => {
    setProbing(true);
    // Probe all in parallel, pick first that responds
    const results = await Promise.all(
      servers.map((s, i) =>
        probeServer(s.url, 3500).then(ok => ({ ok, i }))
      )
    );
    const winner = results.find(r => r.ok);
    setActiveServer(winner ? winner.i : 0); // fallback to first
    setProbing(false);
  }, [id, season, episode]); // eslint-disable-line

  useEffect(() => {
    if (probed.current) return;
    probed.current = true;
    autoSelect();
  }, [autoSelect]);

  const currentUrl = activeServer !== null ? servers[activeServer].url : '';

  return (
    <div className="player" ref={playerRef}>

      {/* ── Iframe ── */}
      {!probing && currentUrl && (
        <iframe
          key={currentUrl}
          title="player"
          src={currentUrl}
          frameBorder="0"
          allowFullScreen
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        />
      )}

      {/* ── Probing overlay ── */}
      {probing && (
        <div className="player-probing">
          <div className="probing-spinner" />
          <p>Finding best server…</p>
        </div>
      )}

      {/* ── Top-right nav ── */}
      <div className="overlay">
        <Link to="/"><i className="fa-solid fa-home" /></Link>
        <Link to={detailsUrl}><i className="fa-solid fa-xmark" /></Link>
      </div>

      {/* ── Server selector button ── */}
      <div className="server-toggle" onClick={() => setShowServers(v => !v)}>
        <i className="fa-solid fa-list" />
        <span>SERVERS</span>
        <i className={`fa-solid fa-chevron-${showServers ? 'up' : 'down'}`} style={{ fontSize: '0.65rem' }} />
      </div>

      {/* ── Server dropdown ── */}
      {showServers && (
        <div className="server-dropdown">
          <div className="server-dropdown-header">
            <span>Select Server</span>
            <button className="auto-btn" onClick={() => { setShowServers(false); probed.current = false; autoSelect(); }}>
              <i className="fa-solid fa-wand-magic-sparkles" /> Auto
            </button>
          </div>
          {servers.map((s, i) => (
            <div
              key={i}
              className={`server-item${activeServer === i ? ' active' : ''}`}
              onClick={() => { setActiveServer(i); setShowServers(false); }}
            >
              <i className={`fa-solid fa-circle-play server-item-icon${activeServer === i ? ' active' : ''}`} />
              <span>{s.name}</span>
              {activeServer === i && <span className="server-badge">Playing</span>}
            </div>
          ))}
        </div>
      )}

      {/* ── Fullscreen toggle ── */}
      <button className="fullscreen-btn" onClick={toggleFullscreen} title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}>
        <i className={`fa-solid ${isFullscreen ? 'fa-compress' : 'fa-expand'}`} />
      </button>

    </div>
  );
};

export default Player;
