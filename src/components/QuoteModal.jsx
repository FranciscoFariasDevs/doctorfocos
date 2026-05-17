import { useState } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Grid, Typography, Box, Alert,
  IconButton, CircularProgress,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '../firebase'

export default function QuoteModal({ open, onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', carModel: '', description: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.description) {
      setError('Por favor completa los campos obligatorios.')
      return
    }
    setLoading(true)
    setError('')
    const { error: err } = await supabase.from('quotes').insert({
      name: form.name,
      phone: form.phone,
      car_model: form.carModel,
      description: form.description,
      status: 'nuevo',
    })
    if (err) {
      setError('Error al enviar. Por favor intenta de nuevo.')
    } else {
      setSuccess(true)
    }
    setLoading(false)
  }

  const handleClose = () => {
    setForm({ name: '', phone: '', carModel: '', description: '' })
    setSuccess(false)
    setError('')
    onClose()
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="primary">Cotizar / Consulta</Typography>
          <Typography variant="body2" color="text.secondary">Cuéntanos y te respondemos pronto</Typography>
        </Box>
        <IconButton onClick={handleClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: 'center', padding: '32px 0' }}
            >
              <CheckCircleIcon sx={{ fontSize: 72, color: '#2e7d32', mb: 2 }} />
              <Typography variant="h5" fontWeight={700} color="primary" gutterBottom>
                ¡Mensaje enviado!
              </Typography>
              <Typography color="text.secondary">
                Revisaremos tu consulta y te contactaremos a la brevedad.
              </Typography>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Grid container spacing={2} sx={{ mt: 0 }}>
                <Grid item xs={12} sm={6}>
                  <TextField label="Nombre *" name="name" fullWidth value={form.name} onChange={handleChange} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField label="Teléfono *" name="phone" fullWidth value={form.phone} onChange={handleChange} placeholder="+56 9 ..." />
                </Grid>
                <Grid item xs={12}>
                  <TextField label="Modelo del auto" name="carModel" fullWidth value={form.carModel} onChange={handleChange} placeholder="Ej: Hyundai Tucson 2020" />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Describe el estado de tus focos *"
                    name="description" fullWidth multiline rows={4}
                    value={form.description} onChange={handleChange}
                    placeholder="Ej: Mis focos están muy amarillos y opacos, el auto es del 2015..."
                  />
                </Grid>
                {error && <Grid item xs={12}><Alert severity="error">{error}</Alert></Grid>}
              </Grid>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 1 }}>
        {success ? (
          <Button onClick={handleClose} variant="contained" color="primary" fullWidth>Cerrar</Button>
        ) : (
          <>
            <Button onClick={handleClose} variant="outlined" sx={{ flex: 1 }}>Cancelar</Button>
            <Button
              onClick={handleSubmit} variant="contained" color="primary"
              disabled={loading} sx={{ flex: 2 }}
              startIcon={loading ? <CircularProgress size={18} color="inherit" /> : null}
            >
              {loading ? 'Enviando...' : 'Enviar Consulta'}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  )
}
