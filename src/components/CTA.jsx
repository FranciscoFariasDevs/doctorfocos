import { Box, Container, Typography, Button, Grid } from '@mui/material'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import RequestQuoteIcon from '@mui/icons-material/RequestQuote'
import { motion } from 'framer-motion'

export default function CTA({ onBook, onQuote }) {
  return (
    <Box sx={{
      py: { xs: 8, md: 12 },
      background: 'linear-gradient(135deg, #0d2137 0%, #1a3a5c 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative circles */}
      <Box sx={{ position: 'absolute', top: -60, right: -60, width: 300, height: 300, borderRadius: '50%', border: '2px solid rgba(255,179,0,0.15)' }} />
      <Box sx={{ position: 'absolute', bottom: -80, left: -80, width: 400, height: 400, borderRadius: '50%', border: '2px solid rgba(255,179,0,0.1)' }} />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center' }}
        >
          <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.2em', color: '#FFB300', mb: 2 }}>
            ¡NO ESPERES MÁS!
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, color: '#fff', mb: 2, lineHeight: 1.2 }}>
            Tu auto merece verse
            <Box component="span" sx={{ color: '#FFB300' }}> increíble</Box>
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.7)', mb: 6, fontSize: '1.1rem', lineHeight: 1.8 }}>
            Reserva tu hora hoy o cotiza sin compromiso.
            Estamos en Tomé listos para transformar tus focos.
          </Typography>

          <Grid container spacing={2} justifyContent="center">
            <Grid item xs={12} sm="auto">
              <Button
                variant="contained" color="secondary" size="large"
                startIcon={<CalendarMonthIcon />}
                onClick={onBook}
                component={motion.button}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                fullWidth
                sx={{ fontSize: '1.05rem', py: 1.8, px: 5 }}
              >
                Reservar Mi Hora
              </Button>
            </Grid>
            <Grid item xs={12} sm="auto">
              <Button
                variant="outlined" size="large"
                startIcon={<RequestQuoteIcon />}
                onClick={onQuote}
                component={motion.button}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                fullWidth
                sx={{
                  color: '#fff', borderColor: 'rgba(255,255,255,0.5)',
                  fontSize: '1.05rem', py: 1.8, px: 5,
                  '&:hover': { borderColor: '#FFB300', color: '#FFB300', backgroundColor: 'rgba(255,179,0,0.08)' },
                }}
              >
                Cotizar Ahora
              </Button>
            </Grid>
          </Grid>
        </motion.div>
      </Container>
    </Box>
  )
}
