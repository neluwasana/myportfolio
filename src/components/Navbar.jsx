import { useState, useEffect, useContext, useRef } from 'react';
import { Box, Container, Typography, Button, IconButton, Collapse } from '@mui/material';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Icon } from '@iconify/react';
import { portfolioData } from '../utils/data';
import profileImg from '../assets/Profile/profile.webp';
import { ThemeContext } from '../theme/ThemeContext';

const NAV_ITEMS = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('About');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isClickScrolling = useRef(false);
  const clickScrollTimer = useRef(null);
  const { mode, toggleTheme } = useContext(ThemeContext);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (isClickScrolling.current) return;

      // Check if user is at the very bottom of the page
      if (window.innerHeight + Math.round(window.scrollY) >= document.documentElement.scrollHeight - 50) {
        setActiveSection('Contact');
        return;
      }

      let current = 'About';
      // Trigger line ~28% down the viewport (or at least 140px below top) so sections activate reliably
      const triggerLine = Math.max(140, window.innerHeight * 0.28);

      for (const section of NAV_ITEMS) {
        const element = document.getElementById(section.toLowerCase());
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= triggerLine) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    const resizeObserver = new ResizeObserver(() => {
      if (window.innerWidth >= 900) {
        setMobileMenuOpen(false);
      }
      handleScroll();
    });
    resizeObserver.observe(document.documentElement);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    handleScroll(); // Call once on mount to set initial state
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      resizeObserver.disconnect();
      if (clickScrollTimer.current) clearTimeout(clickScrollTimer.current);
    };
  }, []);

  const handleNavClick = (item) => {
    setActiveSection(item);
    setMobileMenuOpen(false);
    const element = document.getElementById(item.toLowerCase());
    if (!element) return;

    const offset = window.innerWidth < 900 ? -68 : -80; // Height of the fixed navbar

    // Lock scroll-spy briefly while smooth scrolling to the clicked target
    isClickScrolling.current = true;
    if (clickScrollTimer.current) clearTimeout(clickScrollTimer.current);
    clickScrollTimer.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 950);

    if (window.__lenis) {
      window.__lenis.resize();
      window.__lenis.scrollTo(element, {
        offset,
        onComplete: () => {
          isClickScrolling.current = false;
        },
      });
    } else {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset + offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <Box
      component="header"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        maxWidth: '100vw',
        zIndex: 100,
        backdropFilter: 'blur(12px)',
        borderBottom: mode === 'dark' ? '1px solid rgba(59,130,246,0.12)' : '1px solid rgba(37,99,235,0.1)',
        bgcolor: mode === 'dark' ? 'rgba(9, 13, 22, 0.84)' : 'rgba(255, 255, 255, 0.88)',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 1.25, sm: 2, md: 3 } }}>
        {/* Main toolbar row */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: { xs: 68, md: 80 },
            gap: 1,
          }}
        >
          {/* LEFT: Profile Photo & Logo */}
          <Box
            onClick={() => handleNavClick('About')}
            sx={{
              flex: { xs: '0 1 auto', md: 1 },
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 1, sm: 1.5 },
              cursor: 'pointer',
              minWidth: 0,
            }}
          >
            <Box
              component="img"
              src={profileImg}
              alt="Nelu Wasana profile"
              sx={{
                width: { xs: 36, sm: 44, md: 48 },
                height: { xs: 36, sm: 44, md: 48 },
                minWidth: { xs: 36, sm: 44, md: 48 },
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'center top',
                border: '2px solid',
                borderColor: 'primary.main',
                bgcolor: 'rgba(255,255,255,0.05)',
              }}
            />
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '1rem', sm: '1.2rem', md: '1.45rem' },
                color: 'text.primary',
                letterSpacing: '-0.5px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {portfolioData.personalInfo.name}
              <Box component="span" sx={{ color: 'primary.main' }}></Box>
            </Typography>
          </Box>

          {/* CENTER: Desktop Navigation Links */}
          <Box sx={{ flex: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: { md: 3, lg: 4 } }}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item;
              return (
                <Box
                  key={item}
                  onClick={() => handleNavClick(item)}
                  sx={{
                    position: 'relative',
                    cursor: 'pointer',
                    py: 0.5,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: isActive ? 'primary.main' : 'text.secondary',
                      fontWeight: isActive ? 700 : 500,
                      transition: 'color 0.2s ease',
                      whiteSpace: 'nowrap',
                      '&:hover': { color: 'primary.main' },
                    }}
                  >
                    {item}
                  </Typography>

                  {isActive && (
                    <Box
                      component={motion.div}
                      layoutId="navbar-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      sx={{
                        position: 'absolute',
                        bottom: -2,
                        left: 0,
                        right: 0,
                        height: '2px',
                        bgcolor: 'primary.main',
                        borderRadius: '2px',
                      }}
                    />
                  )}
                </Box>
              );
            })}
          </Box>

          {/* RIGHT: Action Buttons + Mobile Menu Toggle */}
          <Box
            sx={{
              flex: { xs: '0 0 auto', md: 1 },
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: { xs: 0.75, sm: 1.5, md: 2 },
            }}
          >
            <IconButton
              aria-label="Toggle light/dark mode"
              onClick={toggleTheme}
              size="small"
              sx={{
                color: 'text.secondary',
                p: { xs: 0.8, sm: 1 },
                '&:hover': { color: 'text.primary' },
              }}
            >
              <Icon icon={mode === 'dark' ? 'ph:sun-fill' : 'ph:moon-fill'} width="22" />
            </IconButton>

            <IconButton
              aria-label="Visit my GitHub profile"
              href={portfolioData.personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              size="small"
              sx={{
                color: 'text.secondary',
                display: { xs: 'none', sm: 'inline-flex' },
                p: 1,
                '&:hover': { color: 'text.primary' },
              }}
            >
              <Icon icon="mdi:github" width="22" />
            </IconButton>

            <Button
              variant="contained"
              color="primary"
              component="a"
              href={portfolioData.personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Nelu_Wasana_CV.pdf"
              sx={{
                borderRadius: '8px',
                px: { xs: 1.15, sm: 2.5, md: 3 },
                py: { xs: 0.65, sm: 0.9, md: 1 },
                fontSize: { xs: '0.78rem', sm: '0.9rem' },
                minWidth: 'auto',
                whiteSpace: 'nowrap',
              }}
            >
              Resume
            </Button>

            {/* Mobile Hamburger Button (visible below md) */}
            <IconButton
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              size="small"
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                color: 'text.primary',
                p: 0.8,
                ml: 0.25,
                border: mode === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                borderRadius: '8px',
              }}
            >
              <Icon icon={mobileMenuOpen ? 'mdi:close' : 'mdi:menu'} width="22" />
            </IconButton>
          </Box>
        </Box>

        {/* Mobile Dropdown Navigation Menu */}
        <Collapse in={mobileMenuOpen} timeout="auto" unmountOnExit>
          <Box
            sx={{
              display: { xs: 'flex', md: 'none' },
              flexDirection: 'column',
              gap: 0.5,
              py: 2,
              borderTop: mode === 'dark' ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
            }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item;
              return (
                <Box
                  key={item}
                  onClick={() => handleNavClick(item)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    px: 2,
                    py: 1.25,
                    borderRadius: '10px',
                    cursor: 'pointer',
                    bgcolor: isActive ? 'rgba(59, 130, 246, 0.14)' : 'transparent',
                    color: isActive ? 'primary.main' : 'text.secondary',
                    fontWeight: isActive ? 700 : 500,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      bgcolor: 'rgba(59, 130, 246, 0.08)',
                      color: 'primary.main',
                    },
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 'inherit', color: 'inherit' }}>
                    {item}
                  </Typography>
                  {isActive && <Icon icon="mdi:chevron-right" width="18" />}
                </Box>
              );
            })}
            <Box
              component="a"
              href={portfolioData.personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                display: { xs: 'flex', sm: 'none' },
                alignItems: 'center',
                justifyContent: 'space-between',
                px: 2,
                py: 1.25,
                mt: 0.5,
                borderRadius: '10px',
                textDecoration: 'none',
                color: 'text.secondary',
                borderTop: mode === 'dark' ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
                '&:hover': {
                  bgcolor: 'rgba(59, 130, 246, 0.08)',
                  color: 'primary.main',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Icon icon="mdi:github" width="18" />
                <Typography variant="body2" sx={{ fontWeight: 500, color: 'inherit' }}>
                  GitHub Profile
                </Typography>
              </Box>
              <Icon icon="mdi:open-in-new" width="16" />
            </Box>
          </Box>
        </Collapse>
      </Container>

      {/* Scroll Progress Bar */}
      <Box
        component={motion.div}
        style={{ scaleX, transformOrigin: '0%' }}
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, #3b82f6 0%, #6366f1 100%)',
          zIndex: 101,
        }}
      />
    </Box>
  );
};

export default Navbar;
