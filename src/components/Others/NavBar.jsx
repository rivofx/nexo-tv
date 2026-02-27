import React, { useState, useEffect } from 'react';
import '../../styles/NavBar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`navbar${scrolled ? ' scrolled' : ''}${isMenuOpen ? ' mobile-menu-open' : ''}`}>

      {/* ── Left: logo ── */}
      <div className="left-side">
        <a href="/" className="logo-img-link">
          <img src="/assets/logo.png" alt="NexoTV" className="logo-img" />
        </a>
        <i className="fas fa-bars menu-icon" onClick={() => setIsMenuOpen(o => !o)} />
      </div>

      {/* ── Center: nav links ── */}
      <nav className="center-links">
        <a href="/"       className="navbar-link">Home</a>
        <a href="#genres" className="navbar-link">Genres</a>
        <a href="/search" className="navbar-link">Search</a>
      </nav>

      {/* ── Right: search icon ── */}
      <div className="right-side">
        <a href="/search" aria-label="Search">
          <i className="fas fa-magnifying-glass search-icon" />
        </a>
      </div>

      {/* ── Mobile menu ── */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <a href="/"       className="navbar-link">Home</a>
          <a href="#genres" className="navbar-link">Genres</a>
          <a href="/search" className="navbar-link">Search</a>
        </div>
      )}
    </div>
  );
};

export default Navbar;
