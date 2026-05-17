import { useState } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Grid, Typography, Box, Alert,
  IconButton, InputAdornment, CircularProgress, Chip,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { motion, AnimatePresence } from 'framer-motion'
import { collection, addDoc, query, where, getDocs, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'

export default function BookingModal({ open, onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', carModel: '', notes: '' })
  const [discountCode, setDiscountCode] = useState('')
  const [discountInfo, setDiscountInfo] = useState(null)
  const [discountError, setDiscountError] = useState('')
  const [validatingCode, setValidatingCode] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const validateCode = async () => {
    if (!discountCode.trim()) return
    setValidatingCode(true)
    setDiscountError('')
    setDiscountInfo(null)
    try {
      const q = query(
        collection(db, 'discounts'),
        where('code', '==', discountCode.trim().toUpperCase()),
        where('active', '==', true),
      )
      const snap = await getDocs(q)
      if (snap.empty) {
        setDiscountError('Código no válido o inactivo.')
        setValidatingCode(false)
        return
      }
      const doc = snap.docs[0].data()
      const now = new Date()
      const from = doc.validFrom?.toDate?.() || new Date(doc.validFrom)
      const to = doc.validTo?.toDate?.() || new Date(doc.validTo)
      if (now < from || now > to) {
        setDiscountError('Este código ya expiró o aún no está vigente.')
        setValidatingCode(false)
        return
      }
      setDiscountInfo({ ...doc, id: snap.docs[0].id })
    } catch {
      setDiscountError('Error al validar el código. Intenta de nuevo.')
    }
    setValidatingCode(false)
  }

  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.date || !form.time) {
      setError('Por favor completa los campos obligatorios.')
      return
    }
    setLoading(true)
    setError('')
    try {
      await addDoc(collection(db, 'reservations'), {
        ...form,
        discountCode: discountInfo ? discountInfo.code : null,
        discountPercent: discountInfo ? discountInfo.discount : 0,
        status: 'pendiente',
        createdAt: serverTimestamp(),
      })
      setSuccess(true)
    } catch {
      setError('Error al guardar la reserva. Por favor intenta de nuevo.')
    }
    setLoading(false)
  }

  const handleClose = () => {
    setForm({ name: '', phone: '', date: '', time: '', carModel: '', notes: '' })
    setDiscountCode('')
    setDiscountInfo(null)
    setDiscountError('')
    setSuccess(false)
    setError('')
    onClose()
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="primary">Reservar Hora</Typography>
          <Typography variant="body2" color="text.secondary">Completa tus datos y te confirmamos</Typography>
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
                ¡Reserva enviada!
              </Typography>
              <Typography color="text.secondary">
                Nos pondremos en contacto contigo a la brevedad para confirmar tu hora.
              </Typography>
              {discountInfo && (
                <Chip
                  icon={<LocalOfferIcon />}
                  label={`Descuento ${discountInfo.discount}% aplicado`}
                  color="warning"
                  sx={{ mt: 2, fontWeight: 700 }}
                />
              )}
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
                <Grid item xs={12} sm={6}>
                  <TextField label="Fecha *" name="date" type="date" fullWidth value={form.date} onChange={handleChange} InputLabelProps={{ shrink: true }} inputProps={{ min: new Date().toISOString().split('T')[0] }} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField label="Hora preferida *" name="time" type="time" fullWidth value={form.time} onChange={handleChange} InputLabelProps={{ shrink: true }} />
                </Grid>
                <Grid item xs={12}>
                  <TextField label="Modelo del auto" name="carModel" fullWidth value={form.carModel} onChange={handleChange} placeholder="Ej: Toyota Yaris 2018" />
                </Grid>
                <Grid item xs={12}>
                  <TextField label="Notas adicionales" name="notes" fullWidth multiline rows={2} value={form.notes} onChange={handleChange} placeholder="Cuéntanos el estado de tus focos..." />
                </Grid>

                {/* Discount code */}
                <Grid item xs={12}>
                  <Box sx={{ p: 2, borderRadius: 2, border: '1px dashed #FFB300', backgroundColor: '#fffbf0' }}>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#0d2137', mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LocalOfferIcon sx={{ fontSize: 18, color: '#FFB300' }} />
                      ¿Tienes un código de descuento?
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <TextField
                        size="small"
                        placeholder="Ingresa tu código"
                        value={discountCode}
                        onChange={(e) => { setDiscountCode(e.target.value.toUpperCase()); setDiscountInfo(null); setDiscountError('') }}
                        onKeyDown={(e) => e.key === 'Enter' && validateCode()}
                        sx={{ flex: 1, '& input': { fontWeight: 700, letterSpacing: '0.1em' } }}
                        disabled={!!discountInfo}
                      />
                      <Button
                        variant="contained" color="warning" size="small"
                        onClick={discountInfo ? () => { setDiscountInfo(null); setDiscountCode('') } : validateCode}
                        disabled={validatingCode || !discountCode.trim()}
                        sx={{ minWidth: 90, px: 2 }}
                      >
                        {validatingCode ? <CircularProgress size={18} color="inherit" /> : discountInfo ? 'Quitar' : 'Aplicar'}
                      </Button>
                    </Box>
                    {discountError && <Alert severity="error" sx={{ mt: 1.5, py: 0 }}>{discountError}</Alert>}
                    {discountInfo && (
                      <Alert severity="success" sx={{ mt: 1.5 }}
                        icon={<LocalOfferIcon />}
                      >
                        <strong>{discountInfo.discount}% de descuento aplicado</strong>
                        {discountInfo.description ? ` — ${discountInfo.description}` : ''}
                      </Alert>
                    )}
                  </Box>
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
              onClick={handleSubmit} variant="contained" color="secondary"
              disabled={loading} sx={{ flex: 2 }}
              startIcon={loading ? <CircularProgress size={18} color="inherit" /> : null}
            >
              {loading ? 'Enviando...' : 'Confirmar Reserva'}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  )
}
