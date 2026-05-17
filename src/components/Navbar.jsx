import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AppBar, Toolbar, Box, Button, IconButton, Drawer,
  List, ListItem, ListItemButton, ListItemText, useScrollTrigger,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Inicio', id: 'hero' },
  { label: 'Servicios', id: 'servicios' },
  { label: 'Galería', id: 'galeria' },
  { label: 'Proceso', id: 'proceso' },
  { label: 'Contacto', id: 'contacto' },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar({ onBook, onQuote }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: scrolled ? 'rgba(13,33,55,0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'all 0.3s ease',
          borderBottom: scrolled ? '1px solid rgba(255,179,0,0.15)' : 'none',
        }}
      >
        <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto', px: { xs: 2, md: 4 } }}>
          {/* Logo */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => scrollTo('hero')}
            sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer', flexGrow: 1 }}
          >
            <Box
              component="img"
              src="/images/logo.jpeg"
              alt="Dr. Focos Laguna Azul"
              sx={{ width: 48, height: 48, borderRadius: '50%', border: '2px solid #FFB300' }}
            />
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Box sx={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>
                Dr. Focos
              </Box>
              <Box sx={{ fontSize: '0.7rem', fontWeight: 500, color: '#FFB300', letterSpacing: '0.1em' }}>
                LAGUNA AZUL
              </Box>
            </Box>
          </Box>

          {/* Desktop nav */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, alignItems: 'center' }}>
            {navLinks.map((link) => (
              <Button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                sx={{
                  color: '#fff', fontSize: '0.85rem', px: 2, py: 1,
                  borderRadius: 50,
                  '&:hover': { backgroundColor: 'rgba(255,179,0,0.15)', color: '#FFB300' },
                }}
              >
                {link.label}
              </Button>
            ))}
            <Button
              onClick={onBook}
              variant="contained"
              color="secondary"
              sx={{ ml: 2, py: 1, px: 3, fontSize: '0.85rem' }}
            >
              Reservar
            </Button>
            <IconButton
              onClick={() => navigate('/admin')}
              sx={{ ml: 1, color: 'rgba(255,255,255,0.5)', '&:hover': { color: '#FFB300' } }}
              title="Panel Admin"
            >
              <AdminPanelSettingsIcon />
            </IconButton>
          </Box>

          {/* Mobile hamburger */}
          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { md: 'none' }, color: '#fff' }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 280, backgroundColor: '#0d2137', color: '#fff' } }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
          <Box component="img" src="/images/logo.jpeg" alt="Logo"
            sx={{ width: 80, height: 80, borderRadius: '50%', border: '3px solid #FFB300', mb: 1 }} />
          <Box sx={{ fontWeight: 800, fontSize: '1.2rem' }}>Dr. Focos</Box>
          <Box sx={{ fontSize: '0.7rem', color: '#FFB300', letterSpacing: '0.15em' }}>LAGUNA AZUL</Box>
        </Box>
        <List>
          {navLinks.map((link) => (
            <ListItem key={link.id} disablePadding>
              <ListItemButton
                onClick={() => { scrollTo(link.id); setDrawerOpen(false) }}
                sx={{ '&:hover': { backgroundColor: 'rgba(255,179,0,0.1)' } }}
              >
                <ListItemText primary={link.label} primaryTypographyProps={{ fontWeight: 600 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
          <Button
            variant="contained" color="secondary" fullWidth
            onClick={() => { onBook(); setDrawerOpen(false) }}
          >
            Reservar Hora
          </Button>
          <Button
            variant="outlined" fullWidth
            onClick={() => { onQuote(); setDrawerOpen(false) }}
            sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}
          >
            Cotizar
          </Button>
          <Button
            startIcon={<AdminPanelSettingsIcon />}
            onClick={() => navigate('/admin')}
            sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}
          >
            Panel Admin
          </Button>
        </Box>
      </Drawer>
    </>
  )
}
