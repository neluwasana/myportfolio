import { lazy, Suspense, useEffect } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import SmoothScroll from './components/SmoothScroll';

// ── Lazy-loaded sections ─────────────────────────────────────────────────────
// Each section becomes its own JS chunk. The browser downloads only what it
// needs — Hero loads immediately; Skills/Projects/Contact load on demand.
const Hero       = lazy(() => import('./components/Hero'));
const Skills     = lazy(() => import('./components/Skills'));
const Experience = lazy(() => import('./components/Experience'));
const Projects   = lazy(() => import('./components/Projects'));
const Contact    = lazy(() => import('./components/Contact'));
const Footer     = lazy(() => import('./components/Footer'));

// Minimal, non-blocking fallback shown while a chunk is downloading
const SectionFallback = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 10 }}>
    <CircularProgress size={32} color="primary" />
  </Box>
);

function App() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 });
  const orb1Y = useTransform(smoothProgress, [0, 1], ['0%', '28%']);
  const orb2Y = useTransform(smoothProgress, [0, 1], ['0%', '-24%']);

  useEffect(() => {
    // Prevent the browser from restoring scroll position or scrolling to a hash automatically
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <SmoothScroll>
      <Box sx={{ position: 'relative' }}>

        {/* Background gradient orbs — depth-layered parallax on GPU compositor */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'fixed',
            inset: 0,
            width: '100%',
            height: '100%',
            zIndex: 0, pointerEvents: 'none',
            overflow: 'hidden',
          }}
        >
          <Box
            component={motion.div}
            style={{ y: orb1Y }}
            sx={{
              position: 'absolute', top: '-15%', right: '-10%',
              width: { xs: '75vw', sm: '60vw', md: '55vw' },
              height: { xs: '75vw', sm: '60vw', md: '55vw' },
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 68%)',
              willChange: 'transform',
            }}
          />
          <Box
            component={motion.div}
            style={{ y: orb2Y }}
            sx={{
              position: 'absolute', top: '35%', left: '-15%',
              width: { xs: '85vw', sm: '70vw', md: '65vw' },
              height: { xs: '85vw', sm: '70vw', md: '65vw' },
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(99,102,241,0.11) 0%, transparent 68%)',
              willChange: 'transform',
            }}
          />
        </Box>

        {/* Content Layer */}
        <Box sx={{ position: 'relative', zIndex: 10 }}>
          <Navbar />
          <Box id="about">
            <Suspense fallback={<SectionFallback />}>
              <Hero />
            </Suspense>
          </Box>
          <Box id="skills">
            <Suspense fallback={<SectionFallback />}>
              <Skills />
            </Suspense>
          </Box>
          <Box id="experience">
            <Suspense fallback={<SectionFallback />}>
              <Experience />
            </Suspense>
          </Box>
          <Box id="projects">
            <Suspense fallback={<SectionFallback />}>
              <Projects />
            </Suspense>
          </Box>
          <Box id="contact">
            <Suspense fallback={<SectionFallback />}>
              <Contact />
            </Suspense>
          </Box>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </Box>

      </Box>
    </SmoothScroll>
  );
}

export default App;
