import { Box, Container, Typography, Card, Chip, Stack, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { portfolioData } from '../utils/data';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const headerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_OUT_EXPO },
  },
};

const expCardVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: EASE_OUT_EXPO,
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const bulletVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
  },
};

const chipContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.25 },
  },
};

const chipItemVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 280, damping: 20 },
  },
};

const eduGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const eduCardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 220, damping: 22 },
  },
};

const Experience = () => {
  const theme = useTheme();

  return (
    <Box sx={{ py: { xs: 6, sm: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: '980px', mx: 'auto' }}>

          {/* Section Header */}
          <Box
            component={motion.div}
            variants={headerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            sx={{ mb: { xs: 5, md: 8 }, textAlign: 'center', px: { xs: 0.5, sm: 0 } }}
          >
            <Typography
              variant="body2"
              sx={{
                color: 'primary.main',
                fontWeight: 600,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                mb: 1.5,
              }}
            >
              Career &amp; Academic Journey
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.6rem', md: '3.5rem' },
                lineHeight: 1.2,
                mb: 2,
              }}
            >
              Experience &amp;{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Education
              </Box>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                maxWidth: '650px',
                mx: 'auto',
                fontSize: { xs: '0.98rem', sm: '1.1rem' },
                lineHeight: 1.6,
              }}
            >
              Internship availability, applied technical projects, and formal software technology qualifications.
            </Typography>
          </Box>

          {/* Professional Experience */}
          <Box sx={{ mb: { xs: 7, md: 9 } }}>
            <Box
              component={motion.div}
              variants={headerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.5,
                mb: 4,
                textAlign: 'center',
              }}
            >
              <Box
                component={motion.div}
                whileHover={{ rotate: 10, scale: 1.1 }}
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: '12px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'rgba(6, 182, 212, 0.12)',
                  color: 'primary.main',
                  border: '1px solid rgba(6, 182, 212, 0.25)',
                }}
              >
                <Icon icon="mdi:briefcase-outline" width="22" height="22" />
              </Box>
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, fontSize: { xs: '1.25rem', sm: '1.65rem', md: '1.85rem' } }}
              >
                Internship Availability
              </Typography>
            </Box>

            <Stack spacing={4}>
              {portfolioData.experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  variants={expCardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                >
                  <Card
                    sx={{
                      p: { xs: 2.5, sm: 3.5, md: 4.5 },
                      borderRadius: '20px',
                      position: 'relative',
                      overflow: 'hidden',
                      border: theme.palette.mode === 'dark'
                        ? '1px solid rgba(6, 182, 212, 0.2)'
                        : '1px solid rgba(6, 182, 212, 0.25)',
                      transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                      '&:hover': {
                        borderColor: 'rgba(6, 182, 212, 0.45)',
                        boxShadow: '0 16px 40px -12px rgba(6, 182, 212, 0.18)',
                      },
                    }}
                  >
                    {/* Centered / Responsive Top Header */}
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        gap: 1.5,
                        mb: 3.5,
                        pb: 3,
                        borderBottom: theme.palette.mode === 'dark'
                          ? '1px solid rgba(255,255,255,0.08)'
                          : '1px solid rgba(0,0,0,0.08)',
                      }}
                    >
                      <Typography
                        variant="h4"
                        sx={{
                          fontWeight: 700,
                          fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.75rem' },
                          lineHeight: 1.3,
                          wordBreak: 'break-word',
                        }}
                      >
                        {exp.role}
                        <Box
                          component="span"
                          sx={{
                            display: { xs: 'block', sm: 'inline' },
                            color: 'primary.main',
                            ml: { xs: 0, sm: 1 },
                            mt: { xs: 0.5, sm: 0 },
                          }}
                        >
                          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' }, mr: 1 }}>
                            |
                          </Box>
                          {exp.company}
                        </Box>
                      </Typography>

                      <Box
                        sx={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'center',
                          alignItems: 'center',
                          gap: 1.2,
                          width: '100%',
                        }}
                      >
                        <Chip
                          icon={
                            <Box sx={{ display: 'flex', alignItems: 'center', pl: 0.5, flexShrink: 0 }}>
                              <Icon icon="mdi:calendar-range" width="16" />
                            </Box>
                          }
                          label={exp.period}
                          size="small"
                          sx={{
                            height: 'auto',
                            py: 0.6,
                            px: 0.5,
                            maxWidth: '100%',
                            bgcolor: 'rgba(6, 182, 212, 0.12)',
                            color: 'primary.main',
                            fontWeight: 600,
                            borderRadius: '8px',
                            '& .MuiChip-label': {
                              whiteSpace: 'normal',
                              lineHeight: 1.35,
                              textAlign: 'center',
                            },
                          }}
                        />
                        {exp.badge && (
                          <Chip
                            icon={
                              <Box sx={{ display: 'flex', alignItems: 'center', pl: 0.5, flexShrink: 0, color: 'secondary.main' }}>
                                <Icon icon="mdi:star-circle" width="16" />
                              </Box>
                            }
                            label={exp.badge}
                            size="small"
                            sx={{
                              height: 'auto',
                              py: 0.6,
                              px: 0.5,
                              maxWidth: '100%',
                              bgcolor: 'rgba(139, 92, 246, 0.12)',
                              color: theme.palette.mode === 'dark' ? 'secondary.light' : 'secondary.dark',
                              fontWeight: 600,
                              borderRadius: '8px',
                              border: '1px solid rgba(139, 92, 246, 0.28)',
                              '& .MuiChip-label': {
                                whiteSpace: 'normal',
                                lineHeight: 1.35,
                                textAlign: 'center',
                              },
                            }}
                          />
                        )}
                      </Box>
                    </Box>

                    {/* Bullet Points with Scroll-Drawn Vertical Accent Timeline */}
                    <Box sx={{ position: 'relative', pl: { xs: 0, sm: 2.5 }, mb: 3.5 }}>
                      {/* Animated Vertical Timeline Bar (visible on sm+) */}
                      <Box
                        component={motion.div}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT_EXPO }}
                        sx={{
                          display: { xs: 'none', sm: 'block' },
                          position: 'absolute',
                          left: 6,
                          top: 8,
                          bottom: 8,
                          width: '2px',
                          transformOrigin: 'top',
                          background: 'linear-gradient(180deg, #06b6d4 0%, #8b5cf6 100%)',
                          borderRadius: '2px',
                          opacity: 0.6,
                        }}
                      />

                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.2 }}>
                        {exp.highlights.map((item, i) => (
                          <Box
                            component={motion.div}
                            variants={bulletVariants}
                            key={i}
                            sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, textAlign: 'left' }}
                          >
                            <Icon
                              icon="mdi:check-decagram"
                              color="#06b6d4"
                              width="20"
                              style={{ marginTop: '4px', flexShrink: 0 }}
                            />
                            <Typography
                              variant="body1"
                              sx={{
                                color: 'text.secondary',
                                lineHeight: 1.7,
                                fontSize: { xs: '0.9rem', sm: '0.98rem' },
                                wordBreak: 'break-word',
                              }}
                            >
                              <Box component="span" sx={{ color: 'text.primary', fontWeight: 600, mr: 0.8 }}>
                                {item.title}:
                              </Box>
                              {item.desc}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>

                    {/* Tech Stack Chips — Staggered Pop-in */}
                    <Box
                      component={motion.div}
                      variants={chipContainerVariants}
                      sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1 }}
                    >
                      {exp.tech.map((t) => (
                        <motion.div key={t} variants={chipItemVariants} whileHover={{ scale: 1.07, y: -2 }}>
                          <Chip
                            label={t}
                            size="small"
                            sx={{
                              bgcolor: theme.palette.mode === 'dark' ? 'rgba(15, 23, 42, 0.7)' : 'rgba(241, 245, 249, 0.9)',
                              border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
                              color: 'text.primary',
                              fontWeight: 500,
                              borderRadius: '6px',
                              transition: 'border-color 0.2s ease',
                              '&:hover': {
                                borderColor: 'primary.main',
                              },
                            }}
                          />
                        </motion.div>
                      ))}
                    </Box>
                  </Card>
                </motion.div>
              ))}
            </Stack>
          </Box>

          {/* Education & Certifications */}
          <Box>
            <Box
              component={motion.div}
              variants={headerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.5,
                mb: 4,
                textAlign: 'center',
              }}
            >
              <Box
                component={motion.div}
                whileHover={{ rotate: -10, scale: 1.1 }}
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: '12px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'rgba(139, 92, 246, 0.12)',
                  color: '#8b5cf6',
                  border: '1px solid rgba(139, 92, 246, 0.25)',
                }}
              >
                <Icon icon="mdi:school-outline" width="22" height="22" />
              </Box>
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, fontSize: { xs: '1.25rem', sm: '1.65rem', md: '1.85rem' } }}
              >
                Education &amp; Certifications
              </Typography>
            </Box>

            <Box
              component={motion.div}
              variants={eduGridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
                gap: { xs: 2, sm: 3 },
              }}
            >
              {portfolioData.education.map((edu) => (
                <motion.div
                  key={edu.degree}
                  variants={eduCardVariants}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  style={{ height: '100%', minWidth: 0 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      p: { xs: 2.5, sm: 3 },
                      borderRadius: '18px',
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      alignItems: { xs: 'center', sm: 'flex-start' },
                      textAlign: { xs: 'center', sm: 'left' },
                      gap: 2,
                      transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
                      '&:hover': {
                        borderColor: 'rgba(6, 182, 212, 0.45)',
                        boxShadow: '0 12px 32px -10px rgba(6, 182, 212, 0.18)',
                      },
                    }}
                  >
                    <Box
                      component={motion.div}
                      whileHover={{ scale: 1.12, rotate: 8 }}
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '12px',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'rgba(6, 182, 212, 0.1)',
                        color: 'primary.main',
                        border: '1px solid rgba(6, 182, 212, 0.2)',
                      }}
                    >
                      <Icon icon={edu.icon} width="24" height="24" />
                    </Box>

                    <Box sx={{ flex: 1, minWidth: 0, width: '100%' }}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: { xs: 'center', sm: 'space-between' },
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: 1,
                          mb: 0.75,
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'primary.main',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                          }}
                        >
                          {edu.type}
                        </Typography>
                        <Chip
                          label={edu.date}
                          size="small"
                          sx={{
                            height: 'auto',
                            minHeight: 22,
                            maxWidth: '100%',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                            color: 'text.secondary',
                          }}
                        />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, fontSize: { xs: '1rem', sm: '1.05rem' }, mb: 0.5 }}>
                        {edu.degree}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {edu.institution}
                      </Typography>
                    </Box>
                  </Card>
                </motion.div>
              ))}
            </Box>
          </Box>

        </Box>
      </Container>
    </Box>
  );
};

export default Experience;
