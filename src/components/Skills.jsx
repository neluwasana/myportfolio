import { Box, Container, Typography, Card, CardContent, Chip, useTheme } from '@mui/material';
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

const coreGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const coreCardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.88, rotateX: 18 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: { type: 'spring', stiffness: 220, damping: 20 },
  },
};

const categoryCardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
      staggerChildren: 0.035,
      delayChildren: 0.1,
    },
  },
};

const chipVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 280, damping: 20 },
  },
};

const Skills = () => {
  const theme = useTheme();
  return (
    <Box sx={{ py: { xs: 6, sm: 8, md: 10 }, bgcolor: theme.palette.mode === 'dark' ? 'rgba(17, 24, 39, 0.42)' : 'rgba(241, 245, 249, 0.55)' }}>
      <Container maxWidth="lg">

        {/* Animated Section Header */}
        <Box
          component={motion.div}
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          sx={{ mb: { xs: 4, md: 8 }, px: { xs: 0.5, sm: 0 }, textAlign: 'center' }}
        >
          <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', mb: 2 }}>
            My Toolkit
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.85rem', sm: '2.6rem', md: '3.5rem' }, mb: 2 }}>
            Technologies &amp;{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #818cf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Skills
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: '680px', mx: 'auto', fontSize: { xs: '0.95rem', sm: '1.05rem', md: '1.1rem' } }}>
            Enterprise full-stack technologies, frameworks, databases, and core computer science principles I use to architect scalable production platforms.
          </Typography>
        </Box>

        {/* Core Tech Stack Row with 3D Perspective Unfold */}
        <Box
          component={motion.div}
          variants={coreGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          sx={{
            display: { xs: 'grid', sm: 'flex' },
            gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'none' },
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: { xs: 1.5, sm: 2.5, md: 3 },
            mb: { xs: 5, md: 8 },
            perspective: '900px',
          }}
        >
          {portfolioData.skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={coreCardVariants}
              whileHover={{ y: -10, scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              style={{ minWidth: 0 }}
            >
              <Card
                sx={{
                  width: { xs: '100%', sm: 150, md: 165 },
                  maxWidth: { xs: 'none', sm: 165 },
                  height: { xs: 112, sm: 150, md: 165 },
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  cursor: 'default',
                  transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
                  '&:hover': {
                    borderColor: 'primary.main',
                    boxShadow: '0 14px 34px -10px rgba(59, 130, 246, 0.3)',
                  },
                }}
              >
                <CardContent sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Box
                    component={motion.div}
                    whileHover={{ rotate: [0, -8, 8, 0], scale: 1.15 }}
                    transition={{ duration: 0.45 }}
                    sx={{ color: 'text.primary', mb: 1.5, display: 'flex', justifyContent: 'center' }}
                  >
                    <Icon icon={skill.icon} width="44" height="44" />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, fontSize: { xs: '0.85rem', md: '1rem' } }}>
                    {skill.name}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>

        {/* Categorized Technical Skills (6 Categories from CV) with Staggered Chip Cascade */}
        {portfolioData.skillCategories && (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
              gap: { xs: 2, sm: 3 },
              maxWidth: '1050px',
              mx: 'auto',
            }}
          >
            {portfolioData.skillCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={categoryCardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                whileHover={{ y: -5 }}
                style={{ height: '100%', minWidth: 0 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    p: { xs: 2.25, sm: 3.5 },
                    borderRadius: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
                    '&:hover': {
                      borderColor: 'rgba(59, 130, 246, 0.45)',
                      boxShadow: '0 14px 36px -10px rgba(59, 130, 246, 0.22)',
                    },
                  }}
                >
                  {/* Category Header */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
                    <Box
                      component={motion.div}
                      whileHover={{ scale: 1.12, rotate: 8 }}
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '12px',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'rgba(59, 130, 246, 0.12)',
                        color: 'primary.main',
                        border: '1px solid rgba(59, 130, 246, 0.26)',
                      }}
                    >
                      <Icon icon={category.icon} width="24" height="24" />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, fontSize: { xs: '1.05rem', sm: '1.15rem' }, color: 'text.primary' }}>
                      {category.title}
                    </Typography>
                  </Box>

                  {/* Category Skills Chips */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.2 }}>
                    {category.skills.map((item) => (
                      <motion.div key={item.name} variants={chipVariants} whileHover={{ scale: 1.05, y: -2 }} style={{ maxWidth: '100%' }}>
                        <Chip
                          icon={
                            <Box sx={{ display: 'flex', alignItems: 'center', pl: 0.8, color: 'primary.main' }}>
                              <Icon icon={item.icon} width="18" height="18" />
                            </Box>
                          }
                          label={item.name}
                          sx={{
                            height: 'auto',
                            py: 0.75,
                            px: 0.5,
                            maxWidth: '100%',
                            borderRadius: '10px',
                            bgcolor: theme.palette.mode === 'dark' ? 'rgba(9, 13, 22, 0.7)' : 'rgba(241, 245, 249, 0.9)',
                            border: theme.palette.mode === 'dark' ? '1px solid rgba(59, 130, 246, 0.16)' : '1px solid rgba(37, 99, 235, 0.2)',
                            color: 'text.primary',
                            fontWeight: 500,
                            fontSize: '0.85rem',
                            '& .MuiChip-label': {
                              whiteSpace: 'normal',
                              lineHeight: 1.35,
                            },
                            transition: 'border-color 0.2s ease, background-color 0.2s ease',
                            '&:hover': {
                              borderColor: 'primary.main',
                              bgcolor: 'rgba(59, 130, 246, 0.12)',
                            },
                          }}
                        />
                      </motion.div>
                    ))}
                  </Box>
                </Card>
              </motion.div>
            ))}
          </Box>
        )}

      </Container>
    </Box>
  );
};

export default Skills;
