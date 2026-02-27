import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Banner         from './components/Banner';
import MovieDetail    from './components/MovieDetail';
import TvShowDetails  from './components/TvShowDetails';
import Player         from './components/Player';
import SearchPage     from './components/SearchPage';
import NavBar         from './components/Others/NavBar';

import Privacy        from './components/Others/NavSideFiles/Privacy';
import Terms          from './components/Others/NavSideFiles/Terms';
import DMCA           from './components/Others/NavSideFiles/DMCA';
import About          from './components/Others/NavSideFiles/About';

import SideBtn        from './components/Others/SideButtons';
import GenreRows      from './components/GenreRows';
import reportWebVitals from './reportWebVitals';
import './styles/root.css';

/* Wrap any page that needs the nav + side buttons */
const WithNav = ({ children }) => (
  <React.Fragment>
    <NavBar />
    <SideBtn />
    {children}
  </React.Fragment>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <Routes>
        {/* ── Home ── */}
        <Route path="/" element={
          <WithNav>
            <Banner />
            <GenreRows />

          </WithNav>
        } />

        {/* ── Detail pages ── */}
        <Route path="/movie/:id"   element={<WithNav><MovieDetail /></WithNav>} />
        <Route path="/tv/:id"      element={<WithNav><TvShowDetails /></WithNav>} />

        {/* ── Player — no nav, full screen ── */}
        <Route path="/player/:id"                       element={<Player />} />
        <Route path="/player/:id?e=:episode&s=:season"  element={<Player />} />

        {/* ── Search ── */}
        <Route path="/search" element={<SearchPage />} />

        {/* ── Other pages ── */}

        <Route path="/privacy"  element={<WithNav><Privacy /></WithNav>} />
        <Route path="/terms"    element={<WithNav><Terms /></WithNav>} />
        <Route path="/dmca"     element={<WithNav><DMCA /></WithNav>} />
        <Route path="/about"    element={<WithNav><About /></WithNav>} />
      </Routes>
    </Router>
  </React.StrictMode>,
);

reportWebVitals();
