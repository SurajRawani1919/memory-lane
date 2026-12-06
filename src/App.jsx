import { useCallback, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingHearts from './components/FloatingHearts';
import MusicToggle from './components/MusicToggle';
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import Memories from './pages/Memories';
import Timeline from './pages/Timeline';
import MemoryQuiz from './pages/MemoryQuiz';
import Appreciation from './pages/Appreciation';
import Surprises from './pages/Surprises';
import FinalLetter from './pages/FinalLetter';
import { siteConfig } from './data/siteConfig';

const COVER_KEY = 'memory-lane:cover-opened';

// sessionStorage → the cover greets the recipient on every new visit.
// localStorage  → the cover is shown only the very first time.
function coverStorage() {
  try {
    return siteConfig.theme.showCoverEverySession ? window.sessionStorage : window.localStorage;
  } catch {
    return null;
  }
}

function MemoryBook({ onReturnToCover }) {
  const location = useLocation();
  const mainRef = useRef(null);

  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault(); // the URL hash belongs to the router
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      {siteConfig.theme.floatingHearts && <FloatingHearts count={9} />}
      <Navbar />
      <main id="main" className="app-main" ref={mainRef} tabIndex={-1} style={{ outline: 'none' }}>
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/memories" element={<Memories />} />
            <Route path="/journey" element={<Timeline />} />
            <Route path="/quiz" element={<MemoryQuiz />} />
            <Route path="/appreciation" element={<Appreciation />} />
            <Route path="/surprises" element={<Surprises />} />
            <Route path="/letter" element={<FinalLetter />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer onReturnToCover={onReturnToCover} />
    </div>
  );
}

export default function App() {
  const navigate = useNavigate();
  const [opened, setOpened] = useState(() => {
    try {
      return coverStorage()?.getItem(COVER_KEY) === 'yes';
    } catch {
      return false;
    }
  });

  const openBook = useCallback(() => {
    try {
      coverStorage()?.setItem(COVER_KEY, 'yes');
    } catch {
      /* storage unavailable: the cover simply shows again next time */
    }
    setOpened(true);
  }, []);

  const returnToCover = useCallback(() => {
    try {
      coverStorage()?.removeItem(COVER_KEY);
    } catch {
      /* nothing to clear */
    }
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'instant' });
    setOpened(false);
  }, [navigate]);

  return (
    // reducedMotion="user" makes every Framer Motion animation respect
    // the visitor's "reduce motion" accessibility setting.
    <MotionConfig reducedMotion="user">
      {opened && <MemoryBook onReturnToCover={returnToCover} />}
      <AnimatePresence>{!opened && <Welcome key="cover" onOpen={openBook} />}</AnimatePresence>
      <MusicToggle />
    </MotionConfig>
  );
}
