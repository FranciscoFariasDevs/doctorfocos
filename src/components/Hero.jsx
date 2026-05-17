import { Box, Typography, Button, Container } from '@mui/material'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import RequestQuoteIcon from '@mui/icons-material/RequestQuote'
import InstagramIcon from '@mui/icons-material/Instagram'
import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function Hero({ onBook, onQuote }) {
  return (
    <Box
      id="hero"
      sx={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}
    >
      {/* Video background */}
      <Box
        component="video"
        autoPlay muted loop playsInline
        sx={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', zIndex: 0,
        }}
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </Box>

      {/* Dark gradient overlay */}
      <Box sx={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(135deg, rgba(7,21,36,0.92) 0%, rgba(13,33,55,0.85) 50%, rgba(7,21,36,0.75) 100%)',
      }} />

      {/* Decorative amber glow */}
      <Box sx={{
        position: 'absolute', bottom: '-10%', right: '-5%',
        width: { xs: 300, md: 600 }, height: { xs: 300, md: 600 },
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,179,0,0.12) 0%, transparent 70%)',
        zIndex: 1,
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, pt: { xs: 12, md: 14 }, pb: 8 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', gap: 6 }}>

          {/* Text content */}
          <Box sx={{ flex: 1, color: '#fff' }}>
            <motion.div {...fadeUp(0.1)}>
              <Box sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1,
                backgroundColor: 'rgba(255,179,0,0.15)', border: '1px solid rgba(255,179,0,0.4)',
                borderRadius: 50, px: 2.5, py: 0.8, mb: 3,
              }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#FFB300', animation: 'pulse 2s infinite' }} />
                <Typography sx={{ fontSize: '0.8rem', fontWeight: 600, color: '#FFB300', letterSpacing: '0.12em' }}>
                  RESTAURACIÓN PROFESIONAL
                </Typography>
              </Box>
            </motion.div>

            <motion.div {...fadeUp(0.2)}>
              <Typography variant="h1" sx={{
                fontSize: { xs: '2.4rem', sm: '3.2rem', md: '4rem' },
                lineHeight: 1.1, mb: 1, color: '#fff',
              }}>
                Resucitamos
              </Typography>
              <Typography variant="h1" sx={{
                fontSize: { xs: '2.4rem', sm: '3.2rem', md: '4rem' },
                lineHeight: 1.1, mb: 3,
                background: 'linear-gradient(90deg, #FFB300, #FFD54F)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                la mirada de tu auto
              </Typography>
            </motion.div>

            <motion.div {...fadeUp(0.35)}>
              <Typography sx={{ fontSize: { xs: '1.05rem', md: '1.2rem' }, color: 'rgba(255,255,255,0.75)', mb: 4, maxWidth: 520, lineHeight: 1.7 }}>
                No los cambies — <strong style={{ color: '#FFD54F' }}>¡los renovamos!</strong> Restauración
                de focos con polímero profesional. Tu auto con mirada nueva al mejor precio.
              </Typography>
            </motion.div>

            <motion.div {...fadeUp(0.5)}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 5 }}>
                <Button
                  variant="contained" color="secondary" size="large"
                  startIcon={<CalendarMonthIcon />}
                  onClick={onBook}
                  component={motion.button}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  sx={{ fontSize: '1rem', py: 1.5, px: 4 }}
                >
                  Reservar Hora
                </Button>
                <Button
                  variant="outlined" size="large"
                  startIcon={<RequestQuoteIcon />}
                  onClick={onQuote}
                  component={motion.button}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  sx={{
                    color: '#fff', borderColor: 'rgba(255,255,255,0.5)', fontSize: '1rem', py: 1.5, px: 4,
                    '&:hover': { borderColor: '#FFB300', color: '#FFB300', backgroundColor: 'rgba(255,179,0,0.08)' },
                  }}
                >
                  Cotizar
                </Button>
              </Box>
            </motion.div>

            {/* Stats */}
            <motion.div {...fadeUp(0.65)}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {[
                  { num: '100%', label: 'Garantizado' },
                  { num: '🧪', label: 'Polímero Pro' },
                  { num: '📍', label: 'Tomé' },
                ].map((s) => (
                  <Box key={s.label}>
                    <Typography sx={{ fontSize: '1.8rem', fontWeight: 800, color: '#FFB300', lineHeight: 1 }}>{s.num}</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', mt: 0.3, letterSpacing: '0.05em' }}>{s.label}</Typography>
                  </Box>
                ))}
              </Box>
            </motion.div>
          </Box>

          {/* Logo image */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3, type: 'spring', stiffness: 120 }}
            sx={{ flexShrink: 0 }}
          >
            <Box sx={{ position: 'relative' }}>
              <Box sx={{
                position: 'absolute', inset: -12,
                borderRadius: '50%',
                background: 'conic-gradient(from 0deg, #FFB300, transparent, #FFB300)',
                animation: 'spin 6s linear infinite',
                '@keyframes spin': { to: { transform: 'rotate(360deg)' } },
              }} />
              <Box
                component="img"
                src="/images/logo.jpeg"
                alt="Dr. Focos Laguna Azul"
                sx={{
                  width: { xs: 220, md: 320 },
                  height: { xs: 220, md: 320 },
                  borderRadius: '50%',
                  position: 'relative',
                  border: '4px solid #0d2137',
                  boxShadow: '0 0 60px rgba(255,179,0,0.3)',
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* Instagram link */}
        <motion.div {...fadeUp(0.8)}>
          <Box
            component="a"
            href="https://www.instagram.com/doctorfocos.la/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: 'inline-flex', alignItems: 'center', gap: 1, mt: 4,
              color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem',
              '&:hover': { color: '#FFB300' }, transition: 'color 0.2s',
            }}
          >
            <InstagramIcon fontSize="small" />
            @doctorfocos.la
          </Box>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <Box sx={{
        position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
        zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
      }}>
        <Box sx={{
          width: 24, height: 40, border: '2px solid rgba(255,255,255,0.3)', borderRadius: 20,
          display: 'flex', justifyContent: 'center', pt: 1,
        }}>
          <Box sx={{
            width: 4, height: 8, backgroundColor: '#FFB300', borderRadius: 4,
            animation: 'scrollDot 1.8s infinite',
            '@keyframes scrollDot': {
              '0%': { transform: 'translateY(0)', opacity: 1 },
              '100%': { transform: 'translateY(14px)', opacity: 0 },
            },
          }} />
        </Box>
      </Box>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </Box>
  )
}
