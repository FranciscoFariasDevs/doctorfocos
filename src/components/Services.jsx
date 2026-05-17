import { Box, Container, Typography, Card, CardContent, Grid, Button } from '@mui/material'
import FlashOnIcon from '@mui/icons-material/FlashOn'
import ScienceIcon from '@mui/icons-material/Science'
import SpeedIcon from '@mui/icons-material/Speed'
import { motion } from 'framer-motion'

const services = [
  {
    icon: <FlashOnIcon sx={{ fontSize: 40 }} />,
    title: 'Pulido de Faros',
    description:
      'Eliminamos la opacidad, rayaduras y amarillamiento de tus faros con técnica profesional de pulido multi-etapa.',
    features: ['Elimina opacidad', 'Quita rayaduras', 'Brillo inmediato'],
    color: '#FFB300',
  },
  {
    icon: <ScienceIcon sx={{ fontSize: 40 }} />,
    title: 'Restauración con Polímero',
    description:
      'Sellado y protección definitiva con polímero UV de alta durabilidad. El resultado más duradero del mercado.',
    features: ['Protección UV', 'Larga duración', 'Acabado cristalino'],
    color: '#1976d2',
    featured: true,
  },
  {
    icon: <SpeedIcon sx={{ fontSize: 40 }} />,
    title: 'Servicio Express',
    description:
      'Resultados visibles en poco tiempo. Llevamos tu auto de opaco a brillante de forma rápida y profesional.',
    features: ['Rápido y eficiente', 'Sin esperas largas', 'Sin cambiar el foco'],
    color: '#2e7d32',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Services({ onBook }) {
  return (
    <Box id="servicios" sx={{ py: { xs: 8, md: 12 }, backgroundColor: '#f8f9fa' }}>
      <Container maxWidth="lg">
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 8 }}
        >
          <Typography sx={{
            fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.2em',
            color: '#FFB300', mb: 1.5,
          }}>
            NUESTROS SERVICIOS
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, color: '#0d2137', mb: 2 }}>
            ¿Qué hacemos por tu auto?
          </Typography>
          <Typography sx={{ color: '#4a6080', maxWidth: 520, mx: 'auto', lineHeight: 1.8 }}>
            Somos especialistas en restaurar la visibilidad y estética de tus faros.
            No los cambies — ¡los renovamos!
          </Typography>
        </Box>

        <Grid
          container spacing={4}
          component={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {services.map((s) => (
            <Grid item xs={12} md={4} key={s.title} component={motion.div} variants={cardVariants}>
              <Card
                component={motion.div}
                whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(13,33,55,0.15)' }}
                transition={{ type: 'spring', stiffness: 300 }}
                sx={{
                  height: '100%', position: 'relative', overflow: 'visible',
                  border: s.featured ? `2px solid ${s.color}` : '2px solid transparent',
                }}
              >
                {s.featured && (
                  <Box sx={{
                    position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                    backgroundColor: '#1976d2', color: '#fff',
                    px: 3, py: 0.6, borderRadius: 50,
                    fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em',
                    whiteSpace: 'nowrap',
                  }}>
                    MÁS POPULAR
                  </Box>
                )}
                <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Box sx={{
                    width: 72, height: 72, borderRadius: '20px',
                    backgroundColor: `${s.color}18`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: s.color, mb: 3,
                  }}>
                    {s.icon}
                  </Box>
                  <Typography variant="h5" sx={{ mb: 1.5, color: '#0d2137' }}>{s.title}</Typography>
                  <Typography sx={{ color: '#4a6080', lineHeight: 1.8, mb: 3, flexGrow: 1 }}>{s.description}</Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                    {s.features.map((f) => (
                      <Box key={f} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: s.color, flexShrink: 0 }} />
                        <Typography sx={{ fontSize: '0.88rem', color: '#4a6080', fontWeight: 500 }}>{f}</Typography>
                      </Box>
                    ))}
                  </Box>
                  <Button
                    variant={s.featured ? 'contained' : 'outlined'}
                    onClick={onBook}
                    fullWidth
                    sx={{
                      borderColor: s.color, color: s.featured ? '#fff' : s.color,
                      backgroundColor: s.featured ? s.color : 'transparent',
                      '&:hover': { backgroundColor: s.color, color: '#fff', borderColor: s.color },
                    }}
                  >
                    Reservar este servicio
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
