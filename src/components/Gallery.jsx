import { Box, Container, Typography, Grid, Chip } from '@mui/material'
import { motion } from 'framer-motion'
import { useState } from 'react'

const images = [
  { src: '/images/gallery-1.jpeg', label: 'Auto Rojo', type: 'Antes / Después' },
  { src: '/images/gallery-2.jpeg', label: 'Camioneta Negra', type: 'Antes / Después' },
  { src: '/images/gallery-3.jpeg', label: 'Camioneta Negra', type: 'Antes / Después' },
  { src: '/images/gallery-4.jpeg', label: 'SUV Blanca', type: 'Antes / Después' },
  { src: '/images/process-1.jpeg', label: 'SUV Blanca', type: 'En proceso' },
  { src: '/images/process-2.jpeg', label: 'Auto Rojo', type: 'En proceso' },
  { src: '/images/result-1.jpeg', label: 'Auto Plateado', type: 'Resultado' },
  { src: '/images/detail-1.jpeg', label: 'Detalle', type: 'Detalle' },
]

const filterOptions = ['Todos', 'Antes / Después', 'En proceso', 'Resultado']

export default function Gallery() {
  const [filter, setFilter] = useState('Todos')
  const [lightbox, setLightbox] = useState(null)

  const filtered = filter === 'Todos' ? images : images.filter(i => i.type === filter)

  return (
    <Box id="galeria" sx={{ py: { xs: 8, md: 12 }, backgroundColor: '#0d2137' }}>
      <Container maxWidth="lg">
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 6 }}
        >
          <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.2em', color: '#FFB300', mb: 1.5 }}>
            GALERÍA DE TRABAJOS
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, color: '#fff', mb: 2 }}>
            Resultados que hablan solos
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 4 }}>
            Cada trabajo es una transformación. Mira lo que hacemos por tus focos.
          </Typography>

          {/* Filter chips */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5 }}>
            {filterOptions.map((opt) => (
              <Chip
                key={opt}
                label={opt}
                onClick={() => setFilter(opt)}
                sx={{
                  fontWeight: 600,
                  backgroundColor: filter === opt ? '#FFB300' : 'rgba(255,255,255,0.08)',
                  color: filter === opt ? '#0d2137' : 'rgba(255,255,255,0.7)',
                  border: filter === opt ? 'none' : '1px solid rgba(255,255,255,0.2)',
                  '&:hover': { backgroundColor: filter === opt ? '#FFD54F' : 'rgba(255,255,255,0.15)' },
                  cursor: 'pointer',
                }}
              />
            ))}
          </Box>
        </Box>

        <Grid container spacing={2}>
          {filtered.map((img, i) => (
            <Grid item xs={12} sm={6} md={3} key={img.src}>
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => setLightbox(img)}
                style={{ cursor: 'pointer' }}
              >
                <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', aspectRatio: '1', backgroundColor: '#1a3a5c' }}>
                  <Box
                    component="img"
                    src={img.src}
                    alt={img.label}
                    sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <Box sx={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(13,33,55,0.85) 0%, transparent 60%)',
                    display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: 2,
                  }}>
                    <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem' }}>{img.label}</Typography>
                    <Chip
                      label={img.type} size="small"
                      sx={{ backgroundColor: '#FFB300', color: '#0d2137', fontWeight: 700, fontSize: '0.7rem', width: 'fit-content', mt: 0.5 }}
                    />
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Lightbox */}
      {lightbox && (
        <Box
          onClick={() => setLightbox(null)}
          sx={{
            position: 'fixed', inset: 0, zIndex: 9999,
            backgroundColor: 'rgba(0,0,0,0.92)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'zoom-out',
          }}
        >
          <motion.img
            src={lightbox.src}
            alt={lightbox.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ maxWidth: '90vw', maxHeight: '85vh', borderRadius: 16, objectFit: 'contain' }}
          />
        </Box>
      )}
    </Box>
  )
}
