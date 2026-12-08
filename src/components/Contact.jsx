import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Box, Container, Typography, TextField, Button, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { portfolioData } from '../utils/data';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const Contact = () => {
  const theme = useTheme();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE_OUT_EXPO },
    },
  };

  const bentoGridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.07, delayChildren: 0.1 },
    },
  };

  const bentoCardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 240, damping: 20 },
    },
  };

  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setIsSubmitting(false);
          setSubmitStatus('success');
          form.current.reset();
          setTimeout(() => setSubmitStatus(null), 5000);
        },
        (error) => {
          setIsSubmitting(false);
          setSubmitStatus('error');
          console.error('FAILED...', error.text);
          setTimeout(() => setSubmitStatus(null), 5000);
        }
      );
  };

  const textFieldSx = {
    '& .MuiOutlinedInput-root': {
      color: 'text.primary',
      bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
      borderRadius: '12px',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      '& fieldset': { borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' },
      '&:hover fieldset': { borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)' },
      '&.Mui-focused': {
        boxShadow: '0 0 0 3px rgba(6, 182, 212, 0.12)',
      },
      '&.Mui-focused fieldset': { borderColor: 'primary.main' },
    },
    '& .MuiInputLabel-root': { color: 'text.secondary' },
    '& .MuiInputLabel-root.Mui-focused': { color: 'primary.main' }
  };

  const contactLinks = [
    { icon: 'mdi:email-outline',      label: 'Email',    value: portfolioData.personalInfo.email,                                             href: `mailto:${portfolioData.personalInfo.email}` },
    { icon: 'mdi:github',             label: 'GitHub',   value: 'github.com/neluwasana',                                                      href: portfolioData.personalInfo.github },
    { icon: 'mdi:linkedin',           label: 'LinkedIn', value: 'linkedin.com/in/nelu-wasana',                                                href: portfolioData.personalInfo.linkedin },
    { icon: 'mdi:phone-outline',      label: 'Mobile',   value: portfolioData.personalInfo.mobile,                                            href: `tel:${portfolioData.personalInfo.mobile.replace(/\s+/g, '')}` },
    { icon: 'mdi:whatsapp',           label: 'WhatsApp', value: portfolioData.personalInfo.whatsappDisplay || portfolioData.personalInfo.whatsapp, href: `https://wa.me/${portfolioData.personalInfo.whatsapp.replace('+', '')}` },
    { icon: 'mdi:map-marker-outline', label: 'Location', value: portfolioData.personalInfo.location,                                          href: 'https://maps.google.com/?q=Bandarawela,Sri+Lanka' },
  ];

  return (
    <Box sx={{ py: { xs: 6, sm: 8, md: 10 }, position: 'relative' }}>
      <Container maxWidth="lg">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>

          {/* ── Section Header ── */}
          <Box sx={{ mb: { xs: 4, md: 6 }, textAlign: 'center' }}>
            <motion.div variants={itemVariants}>
              <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', mb: 2 }}>
                Get In Touch
              </Typography>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Typography variant="h2" sx={{ fontWeight: 800, mb: { xs: 2, md: 3 }, fontSize: { xs: '1.85rem', sm: '2.6rem', md: '3.5rem' }, lineHeight: 1.2 }}>
                Let's Work{' '}
                <Box
                  component="span"
                  sx={{
                    background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Together.
                </Box>
              </Typography>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: '600px', mx: 'auto', fontSize: { xs: '0.95rem', sm: '1rem' } }}>
                Have a project in mind, looking for a developer, or just want to say hi?
                Feel free to reach out — I'm always open to new opportunities.
              </Typography>
            </motion.div>
          </Box>

          {/* ── Contact Info Chips Grid (Diagonal Bento Stagger) ── */}
          <Box
            component={motion.div}
            variants={bentoGridVariants}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' },
              gap: { xs: 1.5, sm: 2 },
              mb: { xs: 3, sm: 4 },
            }}
          >
            {contactLinks.map(({ icon, label, value, href }) => (
              <Box
                component={motion.a}
                variants={bentoCardVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Connect with me via ${label}`}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: { xs: 1.5, sm: 2 },
                  p: { xs: 2, sm: 2.5 },
                  minWidth: 0,
                  overflow: 'hidden',
                  borderRadius: '16px',
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(15, 23, 42, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                  border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
                  textDecoration: 'none',
                  transition: 'border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease',
                  '&:hover': {
                    border: '1px solid rgba(6, 182, 212, 0.45)',
                    bgcolor: 'rgba(6, 182, 212, 0.06)',
                    boxShadow: '0 12px 28px -10px rgba(6, 182, 212, 0.2)',
                  },
                }}
              >
                <Box
                  component={motion.div}
                  whileHover={{ rotate: 10, scale: 1.12 }}
                  sx={{
                    width: 44, height: 44, borderRadius: '10px', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    bgcolor: 'rgba(6, 182, 212, 0.12)',
                    color: 'primary.main',
                    border: '1px solid rgba(6, 182, 212, 0.2)',
                  }}
                >
                  <Icon icon={icon} width="22" height="22" />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.3 }}>
                    {label}
                  </Typography>
                  <Typography sx={{ color: 'text.primary', fontWeight: 600, fontSize: '0.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {value}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          {/* ── Full-width Contact Form ── */}
          <motion.div variants={itemVariants}>
            <Box ref={form} onSubmit={sendEmail} component="form" sx={{
              p: { xs: 2.25, sm: 4, md: 5 },
              borderRadius: { xs: '18px', sm: '24px' },
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(15, 23, 42, 0.6)' : 'rgba(255, 255, 255, 0.6)',
              border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)',
              boxShadow: theme.palette.mode === 'dark' ? '0 20px 40px rgba(0,0,0,0.2)' : '0 20px 40px rgba(0,0,0,0.05)',
            }}>
              <Box sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                gap: { xs: 1.75, sm: 2 },
              }}>
                {/* Row 1 */}
                <TextField required name="first_name" label="FIRST NAME"    variant="outlined" sx={textFieldSx} />
                <TextField required name="last_name"  label="LAST NAME"     variant="outlined" sx={textFieldSx} />

                {/* Row 2 */}
                <TextField required name="email" type="email" label="EMAIL ADDRESS" variant="outlined" sx={textFieldSx} />
                <TextField required name="phone"      label="PHONE NUMBER"  variant="outlined" sx={textFieldSx} />

                {/* Row 3 — full width */}
                <TextField
                  required
                  name="message"
                  label="ENTER YOUR MESSAGE"
                  variant="outlined"
                  multiline
                  rows={5}
                  sx={{ ...textFieldSx, gridColumn: '1 / -1' }}
                />

                {/* Row 4 — submit full width with spring feedback */}
                <Box
                  component={motion.div}
                  whileHover={{ scale: 1.01, y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  sx={{ gridColumn: '1 / -1' }}
                >
                  <Button
                    type="submit"
                    fullWidth
                    disabled={isSubmitting}
                    variant="contained"
                    color={submitStatus === 'success' ? 'success' : submitStatus === 'error' ? 'error' : 'primary'}
                    size="large"
                    sx={{
                      py: { xs: 1.5, sm: 1.8 },
                      borderRadius: '12px',
                      fontWeight: 700,
                      fontSize: { xs: '0.95rem', sm: '1rem' },
                      letterSpacing: '2px',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {isSubmitting ? 'SENDING...' : submitStatus === 'success' ? 'MESSAGE SENT!' : submitStatus === 'error' ? 'ERROR!' : 'SUBMIT'}
                  </Button>
                </Box>
              </Box>
            </Box>
          </motion.div>

        </motion.div>
      </Container>
    </Box>
  );
};

export default Contact;
