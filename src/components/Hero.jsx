import { Box, Container, Typography, Stack, Button, useTheme } from '@mui/material';
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Icon } from '@iconify/react';
import { portfolioData } from '../utils/data';
import profileImg from '../assets/Profile/profile.webp';

const ICON_SIZE = 74;
const MOBILE_ICON_POSITIONS = [
  { top: 38, left: 38 },
  { top: 38, right: 38 },
  { bottom: 38, left: 38 },
  { bottom: 38, right: 38 },
  { top: 119, left: 4 },
  { top: 119, right: 4 },
  { top: 4, left: 119 },
  { bottom: 4, left: 119 },
];

const SM_ICON_POSITIONS = [
  { top: 10, left: 10 },
  { top: 10, right: 10 },
  { bottom: 10, left: 10 },
  { bottom: 10, right: 10 },
  { top: 138, left: -10 },
  { top: 138, right: -10 },
  { top: -12, left: 143 },
  { bottom: -12, left: 143 },
];

/**
 * Clock-position layout — 8 unique pixel positions around the 380×380 orb container.
 */
const FLOATING_ICONS = [
  // 4 corners
  { icon: 'logos:spring-icon', color: null, style: { top: 15, left: 15 }, dur: 7.0, delay: 0.0 },
  { icon: 'logos:nodejs-icon', color: null, style: { top: 15, left: 290 }, dur: 6.2, delay: 1.0 },
  { icon: 'logos:react', color: null, style: { top: 290, left: 15 }, dur: 7.5, delay: 2.5 },
  { icon: 'fluent:bot-24-regular', color: '#3b82f6', style: { top: 290, left: 290 }, dur: 7.5, delay: 1.5 },
  // 4 edges (mid-left, mid-right, top-center, bottom-center)
  { icon: 'mdi:github', color: 'white', style: { top: 155, left: -50 }, dur: 8.0, delay: 2.0 },
  { icon: 'logos:mongodb-icon', color: null, style: { top: 155, left: 355 }, dur: 6.8, delay: 0.5 },
  { icon: 'logos:java', color: null, style: { top: -45, left: 155 }, dur: 7.2, delay: 1.2 },
  { icon: 'logos:mysql-icon', color: null, style: { top: 350, left: 155 }, dur: 6.5, delay: 0.8 },
];

const GlassIconBox = ({ icon, color }) => {
  const theme = useTheme();
  return (
    <Box
      component={motion.div}
      whileHover={{ scale: 1.15, rotate: 6 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      sx={{
        width: { xs: 42, sm: 54, md: ICON_SIZE },
        height: { xs: 42, sm: 54, md: ICON_SIZE },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: { xs: '12px', sm: '14px', md: '18px' },
        background: theme.palette.mode === 'dark' ? 'rgba(17, 24, 39, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        border: theme.palette.mode === 'dark' ? '1px solid rgba(59,130,246,0.18)' : '1px solid rgba(37,99,235,0.15)',
        boxShadow: theme.palette.mode === 'dark' ? '0 8px 24px rgba(0,0,0,0.45)' : '0 8px 24px rgba(15,23,42,0.1)',
        color: color === 'white' ? 'text.primary' : color,
        cursor: 'pointer',
        '&:hover': {
          borderColor: 'primary.main',
          boxShadow: '0 0 24px rgba(59, 130, 246, 0.4)',
        },
      }}
    >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: { xs: 22, sm: 30, md: 40 } }}>
          <Icon icon={icon} width="1em" height="1em" />
        </Box>
      </Box>
      );
};

      let scrollTimer = null;
      if (typeof window !== 'undefined') {
        window.addEventListener('scroll', () => {
          document.documentElement.classList.add('is-scrolling');
          clearTimeout(scrollTimer);
          scrollTimer = setTimeout(() => {
            document.documentElement.classList.remove('is-scrolling');
          }, 150);
        }, { passive: true });
}

      // Individual floating icon with staggered pop-in + continuous float
      const FloatingIcon = ({icon, color, style, dur, delay, index}) => (
      <Box
        sx={{
          display: 'block',
          position: 'absolute',
          top: { xs: MOBILE_ICON_POSITIONS[index]?.top ?? 'auto', sm: SM_ICON_POSITIONS[index]?.top ?? 'auto', md: style?.top },
          right: { xs: MOBILE_ICON_POSITIONS[index]?.right ?? 'auto', sm: SM_ICON_POSITIONS[index]?.right ?? 'auto', md: 'auto' },
          bottom: { xs: MOBILE_ICON_POSITIONS[index]?.bottom ?? 'auto', sm: SM_ICON_POSITIONS[index]?.bottom ?? 'auto', md: 'auto' },
          left: { xs: MOBILE_ICON_POSITIONS[index]?.left ?? 'auto', sm: SM_ICON_POSITIONS[index]?.left ?? 'auto', md: style?.left },
          zIndex: 3,
          willChange: 'transform',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.4, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 18,
            delay: 0.35 + index * 0.07,
          }}
        >
          <motion.div
            animate={{ y: [-12, 10, -12], rotate: [-4, 4, -4] }}
            transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
          >
            <GlassIconBox icon={icon} color={color} />
          </motion.div>
        </motion.div>
      </Box>
      );

      const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const Hero = () => {
  const theme = useTheme();
      const shouldReduceMotion = useReducedMotion();

      // Interactive 3D Mouse Tilt for the Hero Orb
      const mouseX = useMotionValue(0);
      const mouseY = useMotionValue(0);
      const smoothX = useSpring(mouseX, {stiffness: 140, damping: 22 });
      const smoothY = useSpring(mouseY, {stiffness: 140, damping: 22 });
      const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
      const rotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
  };

  const handleMouseLeave = () => {
        mouseX.set(0);
      mouseY.set(0);
  };

      const containerVariants = {
        hidden: {opacity: 0 },
      visible: {
        opacity: 1,
      transition: {staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

      const itemVariants = {
        hidden: {opacity: 0, y: 28, filter: 'blur(6px)' },
      visible: {
        opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {duration: 0.75, ease: EASE_OUT_EXPO },
    },
  };

      const maskLineVariants = {
        hidden: {y: '105%', opacity: 0 },
      visible: {
        y: '0%',
      opacity: 1,
      transition: {duration: 0.8, ease: EASE_OUT_EXPO },
    },
  };

  const handleScroll = (sectionId) => {
    const element = document.getElementById(sectionId);
      if (element) {
      if (window.__lenis) {
        window.__lenis.scrollTo(element, { offset: -80 });
      } else {
        const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({top: offsetPosition, behavior: 'smooth' });
      }
    }
  };

      return (
      <Box
        sx={{
          pt: { xs: 12, sm: 13, md: 16, lg: 18 },
          pb: { xs: 5, sm: 7, md: 12, lg: 16 },
          minHeight: { xs: 'auto', md: '100vh' },
          display: 'flex',
          alignItems: { xs: 'stretch', md: 'center' },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.35fr 1fr' },
              alignItems: 'center',
              gap: { xs: 3, sm: 4, md: 4, lg: 6 },
            }}
          >

            {/* LEFT: Text Content */}
            <Box sx={{ zIndex: 2, textAlign: { xs: 'center', md: 'left' }, minWidth: 0 }}>
              <motion.div variants={containerVariants} initial="hidden" animate="visible">

                {/* Location & Name Badge */}
                <motion.div variants={itemVariants}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'primary.main',
                      fontWeight: 600,
                      letterSpacing: { xs: '1px', sm: '2px' },
                      textTransform: 'uppercase',
                      mb: { xs: 1, sm: 1.5 },
                      fontSize: { xs: '0.7rem', sm: '0.875rem' },
                    }}
                  >
                    {portfolioData.personalInfo.fullName} • {portfolioData.personalInfo.location}
                  </Typography>
                </motion.div>

                {/* Clip-Mask Headline Reveal */}
                <Box sx={{ mb: 2 }}>
                  <Box sx={{ overflow: 'hidden', pb: 0.5 }}>
                    <motion.div variants={maskLineVariants}>
                      <Typography
                        variant="h1"
                        sx={{
                          fontSize: { xs: 'clamp(1.65rem, 7.5vw, 2.2rem)', sm: '2.85rem', md: '3.25rem', lg: '4.25rem' },
                          lineHeight: 1.08,
                          letterSpacing: { xs: '-1px', md: '-2px' },
                          wordBreak: 'normal',
                        }}
                      >
                        Hi, I'm{' '}
                        <Box
                          component="span"
                          sx={{
                            background: 'linear-gradient(135deg, #3b82f6 0%, #818cf8 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {portfolioData.personalInfo.name}
                        </Box>

                      </Typography>
                    </motion.div>
                  </Box>
                  <Box sx={{ overflow: 'hidden', pb: 0.5 }}>
                    <motion.div variants={maskLineVariants}>
                      <Typography
                        variant="h1"
                        sx={{
                          fontSize: { xs: 'clamp(1.65rem, 7.5vw, 2.2rem)', sm: '2.85rem', md: '3.25rem', lg: '4.25rem' },
                          lineHeight: 1.08,
                          letterSpacing: { xs: '-1px', md: '-2px' },
                          wordBreak: 'normal',
                        }}
                      >
                        I build web apps
                      </Typography>
                    </motion.div>
                  </Box>
                </Box>

                {/* Role Subtitle */}
                <motion.div variants={itemVariants}>
                  <Typography
                    variant="h6"
                    sx={{
                      color: 'text.primary',
                      fontWeight: 600,
                      fontSize: { xs: '0.95rem', sm: '1.05rem', md: '1.2rem' },
                      lineHeight: 1.45,
                      maxWidth: 560,
                      mx: { xs: 'auto', md: 0 },
                      mb: { xs: 1.5, sm: 2.5 },
                    }}
                  >
                    {portfolioData.personalInfo.role}
                  </Typography>
                </motion.div>

                {/* Bio */}
                <motion.div variants={itemVariants}>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      fontSize: { xs: '0.9rem', sm: '1.05rem' },
                      maxWidth: '580px',
                      mb: { xs: 2.5, sm: 4.5 },
                      lineHeight: { xs: 1.65, sm: 1.75 },
                      mx: { xs: 'auto', md: 0 },
                    }}
                  >
                    {portfolioData.personalInfo.bio}
                  </Typography>
                </motion.div>

                {/* CTA Buttons with Spring & Shimmer */}
                <motion.div variants={itemVariants}>
                  <Stack
                    direction="row"
                    spacing={{ xs: 1.5, sm: 2.5 }}
                    useFlexGap
                    sx={{
                      flexWrap: 'wrap',
                      justifyContent: { xs: 'center', md: 'flex-start' },
                      width: { xs: '100%', sm: 'auto' },
                    }}
                  >
                    <Box
                      component={motion.div}
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      sx={{ flex: { xs: '1 1 130px', sm: '0 0 auto' }, maxWidth: { xs: '200px', sm: 'none' } }}
                    >
                      <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        fullWidth
                        onClick={() => handleScroll('projects')}
                        sx={{
                          position: 'relative',
                          overflow: 'hidden',
                          borderRadius: '8px',
                          px: { xs: 1.5, sm: 4 },
                          py: { xs: 1.15, sm: 1.5 },
                          fontSize: { xs: '0.88rem', sm: '1.05rem' },
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                          '&::after': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: '-120%',
                            width: '60%',
                            height: '100%',
                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)',
                            transform: 'skewX(-20deg)',
                            transition: 'left 0.6s ease',
                          },
                          '&:hover::after': {
                            left: '140%',
                          },
                        }}
                      >
                        View Work
                      </Button>
                    </Box>

                    <Box
                      component={motion.div}
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      sx={{ flex: { xs: '1 1 130px', sm: '0 0 auto' }, maxWidth: { xs: '200px', sm: 'none' } }}
                    >
                      <Button
                        variant="outlined"
                        size="large"
                        fullWidth
                        onClick={() => handleScroll('contact')}
                        sx={{
                          borderRadius: '8px',
                          px: { xs: 1.5, sm: 4 },
                          py: { xs: 1.15, sm: 1.5 },
                          fontSize: { xs: '0.88rem', sm: '1.05rem' },
                          whiteSpace: 'nowrap',
                          borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
                          color: 'text.primary',
                          '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
                        }}
                      >
                        Contact Me
                      </Button>
                    </Box>
                  </Stack>
                </motion.div>

              </motion.div>
            </Box>

            {/* RIGHT: Interactive 3D Orb + Floating Icons */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                perspective: '1000px',
                minHeight: { xs: 312, sm: 370, md: 420 },
                py: { xs: 2, sm: 2, md: 0 },
              }}
            >
              <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX: shouldReduceMotion ? 0 : rotateX,
                  rotateY: shouldReduceMotion ? 0 : rotateY,
                  transformStyle: 'preserve-3d',
                  maxWidth: '100%',
                }}
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT_EXPO }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    width: { xs: 280, sm: 340, md: 380 },
                    maxWidth: '100%',
                    height: { xs: 280, sm: 330, md: 380 },
                    overflow: 'visible',
                    mx: 'auto',
                    transform: { xs: 'none', md: 'scale(0.75)', lg: 'scale(0.92)' },
                  }}
                >
                  {/* Personal profile image inside the existing circular area */}
                  <Box
                    component="img"
                    src={profileImg}
                    alt={`${portfolioData.personalInfo.fullName} profile`}
                    sx={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: { xs: 136, sm: 196, md: 240 },
                      height: { xs: 136, sm: 196, md: 240 },
                      borderRadius: '50%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      border: '4px solid rgba(255,255,255,0.12)',
                      boxShadow: '0 0 70px rgba(59, 130, 246, 0.42)',
                      animation: 'orbPulse 5s ease-in-out infinite',
                      zIndex: 2,
                    }}
                  />
                  <style>{`
                  @keyframes orbPulse {
                    0%, 100% { opacity: 0.82; transform: translate(-50%, -50%) scale(0.98); }
                    50%      { opacity: 1;    transform: translate(-50%, -50%) scale(1.04); }
                  }
                `}</style>

                  {FLOATING_ICONS.map((item, i) => (
                    <FloatingIcon key={i} index={i} {...item} />
                  ))}
                </Box>
              </motion.div>
            </Box>

          </Box>
        </Container>
      </Box>
      );
};

      export default Hero;
