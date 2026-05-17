import { Box, Container, Typography, Grid } from '@mui/material'
import { motion } from 'framer-motion'
import PhoneIcon from '@mui/icons-material/Phone'
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'

const steps = [
  {
    num: '01',
    icon: <PhoneIcon sx={{ fontSize: 36 }} />,
    title: 'Contáctanos',
    description: 'Escríbenos por Instagram o usa el formulario de cotización. Te respondemos rápido.',
    color: '#FFB300',
  },
  {
    num: '02',
    icon: <DirectionsCarIcon sx={{ fontSize: 36 }} />,
    title: 'Trae tu auto',
    description: 'Lleva tu auto a nuestro taller en Tomé. Evaluamos el estado de los focos sin costo.',
    color: '#1976d2',
  },
  {
    num: '03',
    icon: <AutoAwesomeIcon sx={{ fontSize: 36 }} />,
    title: 'Retira como nuevo',
    description: 'Aplicamos el polímero y te devolvemos el auto con los focos restaurados y protegidos.',
    color: '#2e7d32',
  },
]

export default function Process() {
  return (
    <Box id="proceso" sx={{ py: { xs: 8, md: 12 }, backgroundColor: '#fff' }}>
      <Container maxWidth="lg">
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 8 }}
        >
          <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.2em', color: '#FFB300', mb: 1.5 }}>
            CÓMO FUNCIONA
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, color: '#0d2137', mb: 2 }}>
            Simple, rápido y profesional
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="stretch">
          {steps.map((step, i) => (
            <Grid item xs={12} md={4} key={step.num}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                style={{ height: '100%' }}
              >
                <Box sx={{
                  p: 4, height: '100%', borderRadius: 4,
                  border: '2px solid #f0f4f8',
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                  position: 'relative', overflow: 'hidden',
                  '&:hover': { border: `2px solid ${step.color}`, boxShadow: `0 8px 32px ${step.color}22` },
                  transition: 'all 0.3s',
                }}>
                  <Typography sx={{
                    position: 'absolute', top: 20, right: 24,
                    fontSize: '4rem', fontWeight: 900, color: '#f0f4f8', lineHeight: 1,
                    userSelect: 'none',
                  }}>
                    {step.num}
                  </Typography>
                  <Box sx={{
                    width: 68, height: 68, borderRadius: '18px',
                    backgroundColor: `${step.color}15`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: step.color, mb: 3,
                  }}>
                    {step.icon}
                  </Box>
                  <Typography variant="h5" sx={{ mb: 1.5, color: '#0d2137', zIndex: 1 }}>{step.title}</Typography>
                  <Typography sx={{ color: '#4a6080', lineHeight: 1.8, zIndex: 1 }}>{step.description}</Typography>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Before/After showcase */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          sx={{ mt: 10, borderRadius: 4, overflow: 'hidden', boxShadow: '0 20px 60px rgba(13,33,55,0.12)' }}
        >
          <Grid container>
            <Grid item xs={12} md={6}>
              <Box sx={{ position: 'relative' }}>
                <Box component="img" src="/images/detail-1.jpeg" alt="Antes"
                  sx={{ width: '100%', height: 340, objectFit: 'cover', display: 'block', filter: 'grayscale(30%)' }} />
                <Box sx={{
                  position: 'absolute', top: 20, left: 20,
                  backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff',
                  px: 2.5, py: 0.8, borderRadius: 50, fontWeight: 700, fontSize: '0.85rem',
                }}>
                  ANTES
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ position: 'relative' }}>
                <Box component="img" src="/images/result-1.jpeg" alt="Después"
                  sx={{ width: '100%', height: 340, objectFit: 'cover', display: 'block' }} />
                <Box sx={{
                  position: 'absolute', top: 20, left: 20,
                  backgroundColor: '#FFB300', color: '#0d2137',
                  px: 2.5, py: 0.8, borderRadius: 50, fontWeight: 700, fontSize: '0.85rem',
                }}>
                  DESPUÉS
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  )
}
