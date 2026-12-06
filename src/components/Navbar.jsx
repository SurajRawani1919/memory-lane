import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { navigation } from '../data/navigation';
import { useScrollProgress } from '../hooks/useScrollProgress';

function ScrollProgressBar() {
  const progress = useScrollProgress();
  return <motion.div className="navbar__progress" style={{ scaleX: progress }} aria-hidden="true" />;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the page changes…
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // …and when Escape is pressed.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label={`${siteConfig.title} — home`}>
          <Heart size={18} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          <span>{siteConfig.title}</span>
        </Link>

        <nav className="navbar__links" aria-label="Main">
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'} className="navbar__link">
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="icon-button navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            className="navbar__mobile"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <ul>
              {navigation.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className="navbar__mobile-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                    <Heart size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <ScrollProgressBar />
    </header>
  );
}
