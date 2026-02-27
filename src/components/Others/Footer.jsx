import React from 'react';
import '../../styles/Footer.css';

const Footer = () => {
    return (
        <footer>
            <div className="footer-content">
                <div className="footer-brand">
                    <div className="footer-logo-letter">N</div>
                    <p className="brand-name">NexoTV</p>
                    <p className="slogan">NexoTV is a free and open-source movie and TV show streaming site. Watch your favorite movies and series completely free of charge — no annoying ads, no account required.</p>
                    <div className="social-link">
                        <a href="https://example.com" target='_blank' rel='noreferrer noopener'>
                            <i className="fas fa-globe"></i>
                        </a>
                        <a href="https://dsc.gg/" target='_blank' rel='noreferrer noopener'>
                            <i className="fab fa-discord"></i>
                        </a>
                        <a href="https://github.com/" target='_blank' rel='noreferrer noopener'>
                            <i className="fab fa-github"></i>
                        </a>
                        <a href="https://www.instagram.com/" target='_blank' rel='noreferrer noopener'>
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a href="https://x.com/" target='_blank' rel='noreferrer noopener'>
                            <i className="fab fa-x-twitter"></i>
                        </a>
                    </div>
                </div>
                <div className="footer-links">
                    <ul>
                        <h4 className="link-heading">Contact</h4>
                        <li className="link-item">
                            <a href="/contact">Contact Form</a>
                        </li>
                        <li className="link-item">
                            <a href="https://dsc.gg/" target='_blank' rel="noreferrer">Discord</a>
                        </li>
                    </ul>

                    <ul>
                        <h4 className="link-heading">Links</h4>
                        <li className="link-item">
                            <a href="/about">About</a>
                        </li>
                        <li className="link-item">
                            <a href="/dmca">DMCA</a>
                        </li>
                    </ul>

                    <ul>
                        <h4 className="link-heading">Legal</h4>
                        <li className="link-item">
                            <a href="/privacy">Privacy Policy</a>
                        </li>
                        <li className="link-item">
                            <a href="/terms">Terms of Use</a>
                        </li>
                    </ul>

                    <ul>
                        <h4 className="link-heading">Browse</h4>
                        <li className="link-item">
                            <a href="#movies">Movies</a>
                        </li>
                        <li className="link-item">
                            <a href="#tvshows">TV Shows</a>
                        </li>

                    </ul>
                </div>
            </div>
            <div className="footer-copyright">
                <div className="copyright">
                    <p>© {new Date().getFullYear()} NexoTV. All rights reserved.</p>
                    <p style={{marginTop: '4px', color: '#555', fontSize: '0.75rem'}}>Built with ReactJS ⚛ · TMDB API 📚 · Open Source</p>
                </div>
                <div className="wrapper">
                    <a href="/dmca">DMCA</a>
                    <a href="/privacy">Privacy</a>
                    <a href="/about">About</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
