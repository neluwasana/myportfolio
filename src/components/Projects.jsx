import { useState } from 'react';
import { Box, Container, Grid, Typography, Card, CardMedia, CardContent, Chip, Button, Collapse, useTheme, Pagination } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@iconify/react';
import { portfolioData } from '../utils/data';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const ProjectCard = ({ project, index }) => {
  const [expanded, setExpanded] = useState(false);
  const theme = useTheme();
  const hasDetails = project.features || project.highlights;
  const isEven = index % 2 === 0;

  return (
    <Grid size={12}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
      >
        <Card 
          sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column-reverse', md: isEven ? 'row' : 'row-reverse' },
            bgcolor: 'transparent',
            border: 'none',
            boxShadow: 'none',
            alignItems: 'stretch',
            gap: { xs: 2.5, sm: 3.5, md: 8 }
          }}
        >
          {/* Image Side */}
          <Box sx={{ flex: 1, width: '100%', minWidth: 0, display: 'flex', flexDirection: 'column', gap: { xs: 2, md: 3 } }}>
            {/* Main Image with Portfolio Theme Tint & Glassmorphic Shine Sweep */}
            <Box
              component={motion.div}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              sx={{ 
                flex: 1,
                borderRadius: { xs: '16px', md: '20px' }, 
                overflow: 'hidden', 
                position: 'relative',
                aspectRatio: { xs: '16 / 10', md: 'auto' },
                minHeight: { xs: '180px', sm: '220px', md: '250px' },
                maxHeight: { xs: '240px', sm: '300px', md: '350px' },
                border: theme.palette.mode === 'dark' ? '1px solid rgba(6, 182, 212, 0.18)' : '1px solid rgba(6, 182, 212, 0.22)',
                boxShadow: theme.palette.mode === 'dark' ? '0 16px 36px -12px rgba(0,0,0,0.45)' : '0 16px 36px -12px rgba(6, 182, 212, 0.12)',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.16) 0%, rgba(139, 92, 246, 0.14) 100%)',
                  transition: 'opacity 0.4s ease',
                  zIndex: 1,
                  pointerEvents: 'none',
                },
                '&:hover::before': {
                  opacity: 0,
                },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(120deg, transparent 30%, rgba(255, 255, 255, 0.16) 50%, transparent 70%)',
                  transform: 'translateX(-120%)',
                  transition: 'transform 0.65s ease',
                  zIndex: 2,
                  pointerEvents: 'none',
                },
                '&:hover::after': {
                  transform: 'translateX(120%)',
                },
                '&:hover': {
                  borderColor: 'primary.main',
                }
              }}
            >
              <CardMedia
                component="img"
                image={project.image}
                alt={`${project.title} — project screenshot`}
                loading="lazy"
                decoding="async"
                sx={{ 
                  width: '100%', 
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                  '&:hover': {
                    transform: 'scale(1.06)'
                  }
                }}
              />
            </Box>

            {/* Extra Images (Expandable) */}
            <AnimatePresence>
              {expanded && project.extraImages && project.extraImages.map((img, idx) => (
                <Box
                  component={motion.div}
                  key={idx}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  sx={{ 
                    flex: 1,
                    borderRadius: { xs: '16px', md: '20px' }, 
                    overflow: 'hidden', 
                    position: 'relative',
                    aspectRatio: { xs: '16 / 10', md: 'auto' },
                    minHeight: { xs: '180px', sm: '220px', md: '250px' },
                    maxHeight: { xs: '240px', sm: '300px', md: '350px' },
                    border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                  }}
                >
                  <CardMedia
                    component="img"
                    image={img}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    sx={{ 
                      width: '100%', 
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                      '&:hover': {
                        transform: 'scale(1.05)'
                      }
                    }}
                  />
                </Box>
              ))}
            </AnimatePresence>
          </Box>

          {/* Content Side */}
          <Box sx={{ flex: 1, width: '100%', minWidth: 0, textAlign: { xs: 'center', md: 'left' }, display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ p: 0 }}>
              {project.category && (
                <Typography
                  variant="caption"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 700,
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    display: 'block',
                    mb: 1,
                  }}
                >
                  {project.category}
                </Typography>
              )}
              <Typography variant="h3" sx={{ mb: 2, fontSize: { xs: '1.4rem', sm: '1.85rem', md: '2.25rem' }, lineHeight: 1.25 }}>
                {project.title}
              </Typography>
              
              <Box
                sx={{
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.85)',
                  p: { xs: 2, sm: 3 },
                  borderRadius: '16px',
                  mb: { xs: 2.5, md: 3 },
                  border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
                  transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
                  '&:hover': {
                    borderColor: 'rgba(6, 182, 212, 0.3)',
                    boxShadow: '0 12px 30px -10px rgba(6, 182, 212, 0.14)',
                  },
                }}
              >
                <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: (expanded && hasDetails) ? 2 : 0 }}>
                  {project.description}
                </Typography>
                
                {hasDetails && (
                  <>
                    <Collapse in={expanded}>
                      {project.features && (
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 2 }}>
                          {project.features.map((feature, idx) => (
                            <Box
                              component={motion.div}
                              key={idx}
                              initial={false}
                              animate={expanded ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                              transition={{ duration: 0.35, delay: idx * 0.05 }}
                              sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, textAlign: 'left' }}
                            >
                              <Icon icon="mdi:check-circle" color="#06b6d4" width="20" style={{ marginTop: '4px', flexShrink: 0 }} />
                              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                                <Box component="span" sx={{ color: 'text.primary', fontWeight: 600, mr: 1 }}>{feature.title}:</Box>
                                {feature.desc}
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                      )}

                      {project.highlights && (
                        <Box sx={{ mt: 3, pt: 3, borderTop: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)' }}>
                          <Typography variant="subtitle2" sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', mb: 2, textAlign: 'left' }}>
                            Technical Highlights
                          </Typography>
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                            {project.highlights.map((highlight, idx) => (
                              <Box
                                component={motion.div}
                                key={idx}
                                initial={false}
                                animate={expanded ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                                transition={{ duration: 0.35, delay: 0.1 + idx * 0.06 }}
                                sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, textAlign: 'left' }}
                              >
                                <Icon icon="mdi:lightning-bolt" color="#8b5cf6" width="20" style={{ marginTop: '2px', flexShrink: 0 }} />
                                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                                  {highlight}
                                </Typography>
                              </Box>
                            ))}
                          </Box>
                        </Box>
                      )}
                    </Collapse>
                    <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-start' }, mt: expanded ? 3 : 2 }}>
                      <Button 
                        onClick={() => setExpanded(!expanded)}
                        endIcon={<Icon icon={expanded ? "mdi:chevron-up" : "mdi:chevron-down"} />}
                        sx={{ 
                          color: 'primary.main', 
                          textTransform: 'none', 
                          fontWeight: 600,
                          p: 0,
                          '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' }
                        }}
                      >
                        {expanded ? 'Show Less' : 'Read More'}
                      </Button>
                    </Box>
                  </>
                )}
              </Box>

              {/* Tech Stack Chips */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: { xs: 2.5, md: 4 }, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                {project.tech.map((t, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.06, y: -2 }} style={{ maxWidth: '100%' }}>
                    <Chip 
                      label={t} 
                      size="small"
                      sx={{ 
                        bgcolor: 'rgba(6, 182, 212, 0.1)', 
                        color: 'primary.main',
                        fontWeight: 600,
                        borderRadius: '6px',
                        border: '1px solid rgba(6, 182, 212, 0.2)',
                      }} 
                    />
                  </motion.div>
                ))}
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                {project.liveUrl && project.liveUrl !== 'https://example.com' && (
                  <Box component={motion.div} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                    <Button 
                      variant="contained" 
                      color="primary"
                      fullWidth
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<Icon icon="mdi:open-in-new" />}
                      sx={{ borderRadius: '8px' }}
                    >
                      Visit Live Site
                    </Button>
                  </Box>
                )}
                {project.githubUrl && (
                  <Box component={motion.div} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                    <Button
                      variant={project.liveUrl && project.liveUrl !== 'https://example.com' ? 'outlined' : 'contained'}
                      color="primary"
                      fullWidth
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<Icon icon="mdi:github" />}
                      sx={{ borderRadius: '8px' }}
                    >
                      View on GitHub
                    </Button>
                  </Box>
                )}
              </Box>

            </CardContent>
          </Box>

        </Card>
      </motion.div>
    </Grid>
  );
};

const Projects = () => {
  const [page, setPage] = useState(1);
  const projectsPerPage = 3;
  const pageCount = Math.ceil(portfolioData.projects.length / projectsPerPage);

  const handleChange = (event, value) => {
    setPage(value);
    const element = document.getElementById('projects');
    if (element) {
      const offset = window.innerWidth < 900 ? -68 : -80;
      if (window.__lenis) {
        window.__lenis.scrollTo(element, { offset });
      } else {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset + offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }
  };

  const displayedProjects = portfolioData.projects.slice(
    (page - 1) * projectsPerPage,
    page * projectsPerPage
  );

  return (
    <Box sx={{ py: { xs: 6, sm: 9, md: 14 }, overflow: 'hidden' }}>
      <Container maxWidth="lg">
        
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          sx={{ mb: { xs: 5, md: 10 }, px: { xs: 0.5, sm: 0 }, textAlign: 'center' }}
        >
          <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', mb: 2 }}>
            Featured Work
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.85rem', sm: '2.6rem', md: '3.5rem' }, mb: 2 }}>
            Latest{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Projects
            </Box>
          </Typography>
        </Box>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            <Grid container spacing={{ xs: 4, md: 6 }}>
              {displayedProjects.map((project, index) => (
                <ProjectCard key={`${project.title}-${index}`} project={project} index={index} />
              ))}
            </Grid>
          </motion.div>
        </AnimatePresence>

        {pageCount > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 5, md: 8 } }}>
            <Pagination 
              count={pageCount} 
              page={page} 
              onChange={handleChange} 
              color="primary"
              size="medium"
              sx={{
                '& .MuiPaginationItem-root': {
                  color: 'text.secondary',
                  '&.Mui-selected': {
                    color: 'white',
                  }
                }
              }}
            />
          </Box>
        )}

      </Container>
    </Box>
  );
};

export default Projects;
