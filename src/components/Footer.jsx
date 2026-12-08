import { Box, Container, Typography, IconButton, Divider, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { portfolioData } from '../utils/data';

const Footer = () => {
  const theme = useTheme();
  const year = new Date().getFullYear();
  const name = portfolioData.personalInfo.name.split(' ')[0];

  const socials = [
    { icon: 'mdi:github',    href: portfolioData.personalInfo.github,   label: 'GitHub' },
    { icon: 'mdi:linkedin',  href: portfolioData.personalInfo.linkedin, label: 'LinkedIn' },
    { icon: 'mdi:whatsapp',  href: `https://wa.me/${portfolioData.personalInfo.whatsapp.replace('+', '')}`, label: 'WhatsApp' },
    { icon: 'mdi:email',     href: `mailto:${portfolioData.personalInfo.email}`, label: 'Email' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        py: { xs: 4, md: 5 },
        mt: { xs: 2, md: 4 },
        borderTop: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
        bgcolor: theme.palette.mode === 'dark' ? 'rgba(15, 23, 42, 0.6)' : 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <Container maxWidth="lg">
        
        {/* Social Icons Row with Stagger & Spring Hover */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, mb: 3 }}
        >
          {socials.map(({ icon, href, label }) => (
            <Box
              key={label}
              component={motion.div}
              whileHover={{ y: -4, scale: 1.1 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 350, damping: 18 }}
            >
              <IconButton
                component="a"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                sx={{
                  color: 'text.secondary',
                  border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
                  width: 42, height: 42,
                  transition: 'color 0.25s, border-color 0.25s, background-color 0.25s',
                  '&:hover': {
                    color: 'primary.main',
                    borderColor: 'primary.main',
                    bgcolor: 'rgba(6, 182, 212, 0.08)',
                  },
                }}
              >
                <Icon icon={icon} width="20" height="20" />
              </IconButton>
            </Box>
          ))}
        </Box>

        <Divider sx={{ borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', mb: 3 }} />

        {/* Copyright */}
        <Box sx={{ textAlign: 'center', px: 1 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary', letterSpacing: '0.5px', fontSize: { xs: '0.82rem', sm: '0.875rem' } }}>
            © {year}{' '}
            <Box component="span" sx={{ color: 'primary.main', fontWeight: 700 }}>
              {name}
            </Box>
            . Designed &amp; Built using React &amp; MUI.
          </Typography>
          <Typography variant="caption" sx={{ color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.4)', mt: 0.5, display: 'block' }}>
            All rights reserved.
          </Typography>
        </Box>

      </Container>
    </Box>
  );
};

export default Footer;
