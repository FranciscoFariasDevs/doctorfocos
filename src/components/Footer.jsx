import { Box, Container, Typography, Grid, Link, IconButton, Divider } from '@mui/material'
import InstagramIcon from '@mui/icons-material/Instagram'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import FlashOnIcon from '@mui/icons-material/FlashOn'

const navLinks = [
  { label: 'Servicios', id: 'servicios' },
  { label: 'Galería', id: 'galeria' },
  { label: 'Proceso', id: 'proceso' },
  { label: 'Contacto', id: 'contacto' },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <Box id="contacto" sx={{ backgroundColor: '#071524', color: '#fff', pt: { xs: 8, md: 10 }, pb: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} sx={{ mb: 6 }}>
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box component="img" src="/images/logo.jpeg" alt="Logo"
                sx={{ width: 56, height: 56, borderRadius: '50%', border: '2px solid #FFB300' }} />
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: '1.2rem', lineHeight: 1.1 }}>Dr. Focos</Typography>
                <Typography sx={{ fontSize: '0.7rem', color: '#FFB300', letterSpacing: '0.15em' }}>LAGUNA AZUL</Typography>
              </Box>
            </Box>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, mb: 3, maxWidth: 280 }}>
              Especialistas en restauración y pulido de faros con polímero UV. Transformamos la mirada de tu auto.
            </Typography>
            <IconButton
              component="a"
              href="https://www.instagram.com/doctorfocos.la/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                backgroundColor: 'rgba(255,255,255,0.08)',
                color: '#fff',
                '&:hover': { backgroundColor: '#E1306C', transform: 'scale(1.1)' },
                transition: 'all 0.3s',
              }}
            >
              <InstagramIcon />
            </IconButton>
          </Grid>

          {/* Links */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography sx={{ fontWeight: 700, mb: 3, color: '#FFB300', letterSpacing: '0.1em', fontSize: '0.85rem' }}>
              NAVEGACIÓN
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {navLinks.map((l) => (
                <Link
                  key={l.id}
                  component="button"
                  underline="none"
                  onClick={() => scrollTo(l.id)}
                  sx={{
                    color: 'rgba(255,255,255,0.6)', fontWeight: 500, textAlign: 'left', fontSize: '0.95rem',
                    '&:hover': { color: '#FFB300', pl: 0.5 }, transition: 'all 0.2s',
                  }}
                >
                  {l.label}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Contact */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography sx={{ fontWeight: 700, mb: 3, color: '#FFB300', letterSpacing: '0.1em', fontSize: '0.85rem' }}>
              CONTACTO
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <LocationOnIcon sx={{ color: '#FFB300', mt: 0.3, flexShrink: 0 }} />
                <Box>
                  <Typography sx={{ fontWeight: 600, color: '#fff' }}>Ubicación</Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>Tomé, Región del Biobío, Chile</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <InstagramIcon sx={{ color: '#FFB300', mt: 0.3, flexShrink: 0 }} />
                <Box>
                  <Typography sx={{ fontWeight: 600, color: '#fff' }}>Instagram</Typography>
                  <Link
                    href="https://www.instagram.com/doctorfocos.la/"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', '&:hover': { color: '#FFB300' } }}
                  >
                    @doctorfocos.la
                  </Link>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <FlashOnIcon sx={{ color: '#FFB300', mt: 0.3, flexShrink: 0 }} />
                <Box>
                  <Typography sx={{ fontWeight: 600, color: '#fff' }}>Servicios</Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>Pulido de Faros · Restauración con Polímero</Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mb: 3 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
          <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
            © {new Date().getFullYear()} Dr. Focos Laguna Azul. Todos los derechos reservados.
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
            Tomé, Chile
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}
