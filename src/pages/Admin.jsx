import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box, Container, Typography, TextField, Button, Alert,
  Tabs, Tab, Card, CardContent, Chip, Grid, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Badge, CircularProgress, InputAdornment, Switch, FormControlLabel,
  Tooltip, Divider,
} from '@mui/material'
import { supabase } from '../firebase'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import LogoutIcon from '@mui/icons-material/Logout'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import MessageIcon from '@mui/icons-material/Message'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PendingIcon from '@mui/icons-material/Pending'
import RefreshIcon from '@mui/icons-material/Refresh'
import { motion } from 'framer-motion'

const statusColor = {
  pendiente: 'warning',
  confirmada: 'success',
  cancelada: 'error',
  nuevo: 'info',
  atendido: 'success',
}

function TabPanel({ value, index, children }) {
  return value === index ? <Box sx={{ pt: 3 }}>{children}</Box> : null
}

// ─── Discount Manager ────────────────────────────────────────────────────
function DiscountManager() {
  const [discounts, setDiscounts] = useState([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState({ code: '', discount: '', validFrom: '', validTo: '', description: '', active: true })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const fetchDiscounts = useCallback(async () => {
    const { data } = await supabase.from('discounts').select('*').order('created_at', { ascending: false })
    if (data) setDiscounts(data)
  }, [])

  useEffect(() => {
    fetchDiscounts()
    const channel = supabase.channel('discounts-admin')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'discounts' }, fetchDiscounts)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [fetchDiscounts])

  const handleSave = async () => {
    if (!form.code || !form.discount || !form.validFrom || !form.validTo) {
      setError('Completa todos los campos obligatorios.')
      return
    }
    if (Number(form.discount) <= 0 || Number(form.discount) > 100) {
      setError('El descuento debe ser entre 1 y 100.')
      return
    }
    setSaving(true)
    setError('')
    const { error: err } = await supabase.from('discounts').insert({
      code: form.code.toUpperCase().trim(),
      discount: Number(form.discount),
      valid_from: new Date(form.validFrom).toISOString(),
      valid_to: new Date(form.validTo + 'T23:59:59').toISOString(),
      description: form.description,
      active: form.active,
    })
    if (err) {
      setError(err.message.includes('unique') ? 'Ese código ya existe.' : 'Error al guardar el código.')
    } else {
      setForm({ code: '', discount: '', validFrom: '', validTo: '', description: '', active: true })
      setDialogOpen(false)
    }
    setSaving(false)
  }

  const toggleActive = async (id, current) => {
    await supabase.from('discounts').update({ active: !current }).eq('id', id)
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar este código de descuento?')) {
      await supabase.from('discounts').delete().eq('id', id)
    }
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" fontWeight={700}>Códigos de Descuento</Typography>
        <Button variant="contained" color="secondary" startIcon={<AddIcon />} onClick={() => setDialogOpen(true)}>
          Nuevo Código
        </Button>
      </Box>

      {discounts.length === 0 ? (
        <Card sx={{ textAlign: 'center', py: 6 }}>
          <LocalOfferIcon sx={{ fontSize: 48, color: '#ccc', mb: 2 }} />
          <Typography color="text.secondary">No hay códigos creados aún.</Typography>
        </Card>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ '& th': { fontWeight: 700, backgroundColor: '#f8f9fa' } }}>
                <TableCell>Código</TableCell>
                <TableCell>Descuento</TableCell>
                <TableCell>Válido desde</TableCell>
                <TableCell>Válido hasta</TableCell>
                <TableCell>Descripción</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell align="center">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {discounts.map((d) => {
                const now = new Date()
                const from = new Date(d.valid_from)
                const to = new Date(d.valid_to)
                const expired = now > to
                const notYet = now < from
                return (
                  <TableRow key={d.id} hover>
                    <TableCell>
                      <Typography fontWeight={700} sx={{ letterSpacing: '0.1em', fontFamily: 'monospace', fontSize: '1rem' }}>
                        {d.code}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={`${d.discount}%`} color="warning" sx={{ fontWeight: 700 }} />
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.85rem' }}>{from.toLocaleDateString('es-CL')}</TableCell>
                    <TableCell sx={{ fontSize: '0.85rem' }}>{to.toLocaleDateString('es-CL')}</TableCell>
                    <TableCell sx={{ color: '#4a6080', fontSize: '0.85rem' }}>{d.description || '—'}</TableCell>
                    <TableCell>
                      {expired ? (
                        <Chip label="Expirado" size="small" color="error" />
                      ) : notYet ? (
                        <Chip label="No vigente" size="small" color="default" />
                      ) : d.active ? (
                        <Chip label="Activo" size="small" color="success" />
                      ) : (
                        <Chip label="Inactivo" size="small" color="default" />
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                        <Tooltip title={d.active ? 'Desactivar' : 'Activar'}>
                          <Switch size="small" checked={!!d.active} onChange={() => toggleActive(d.id, d.active)} color="success" />
                        </Tooltip>
                        <Tooltip title="Eliminar">
                          <IconButton size="small" color="error" onClick={() => handleDelete(d.id)}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Create dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>Crear Código de Descuento</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Código *" fullWidth
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                placeholder="VERANO20"
                inputProps={{ style: { fontFamily: 'monospace', fontWeight: 700, letterSpacing: '0.1em' } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="% Descuento *" fullWidth type="number"
                value={form.discount}
                onChange={(e) => setForm({ ...form, discount: e.target.value })}
                InputProps={{ endAdornment: <InputAdornment position="end">%</InputAdornment> }}
                inputProps={{ min: 1, max: 100 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Válido desde *" fullWidth type="date"
                value={form.validFrom}
                onChange={(e) => setForm({ ...form, validFrom: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Válido hasta *" fullWidth type="date"
                value={form.validTo}
                onChange={(e) => setForm({ ...form, validTo: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Descripción (opcional)" fullWidth
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Ej: Promoción de verano 2025"
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={<Switch checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} color="success" />}
                label="Activar inmediatamente"
              />
            </Grid>
            {error && <Grid item xs={12}><Alert severity="error">{error}</Alert></Grid>}
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 1 }}>
          <Button onClick={() => { setDialogOpen(false); setError('') }} variant="outlined" sx={{ flex: 1 }}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained" color="secondary" disabled={saving} sx={{ flex: 2 }}>
            {saving ? <CircularProgress size={18} color="inherit" /> : 'Crear Código'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

// ─── Reservations List ────────────────────────────────────────────────────
function ReservationsList() {
  const [reservations, setReservations] = useState([])

  const fetchReservations = useCallback(async () => {
    const { data } = await supabase.from('reservations').select('*').order('created_at', { ascending: false })
    if (data) setReservations(data)
  }, [])

  useEffect(() => {
    fetchReservations()
    const channel = supabase.channel('reservations-admin')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reservations' }, fetchReservations)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [fetchReservations])

  const updateStatus = async (id, status) => {
    await supabase.from('reservations').update({ status }).eq('id', id)
  }

  if (reservations.length === 0) {
    return (
      <Card sx={{ textAlign: 'center', py: 6 }}>
        <CalendarMonthIcon sx={{ fontSize: 48, color: '#ccc', mb: 2 }} />
        <Typography color="text.secondary">No hay reservas aún.</Typography>
      </Card>
    )
  }

  return (
    <Grid container spacing={2}>
      {reservations.map((r) => (
        <Grid item xs={12} md={6} key={r.id}>
          <Card sx={{ p: 0.5 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                <Box>
                  <Typography fontWeight={700} fontSize="1.05rem">{r.name}</Typography>
                  <Typography color="text.secondary" fontSize="0.85rem">{r.phone}</Typography>
                </Box>
                <Chip label={r.status} color={statusColor[r.status] || 'default'} size="small" sx={{ fontWeight: 600 }} />
              </Box>
              <Divider sx={{ mb: 1.5 }} />
              <Grid container spacing={1} sx={{ mb: 1.5 }}>
                <Grid item xs={6}>
                  <Typography fontSize="0.78rem" color="text.secondary">Fecha</Typography>
                  <Typography fontWeight={600} fontSize="0.9rem">{r.date}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography fontSize="0.78rem" color="text.secondary">Hora</Typography>
                  <Typography fontWeight={600} fontSize="0.9rem">{r.time}</Typography>
                </Grid>
                {r.car_model && (
                  <Grid item xs={12}>
                    <Typography fontSize="0.78rem" color="text.secondary">Auto</Typography>
                    <Typography fontWeight={500} fontSize="0.9rem">{r.car_model}</Typography>
                  </Grid>
                )}
                {r.discount_code && (
                  <Grid item xs={12}>
                    <Chip
                      icon={<LocalOfferIcon />}
                      label={`Código: ${r.discount_code} (${r.discount_percent}% dto.)`}
                      color="warning" size="small" sx={{ fontWeight: 700 }}
                    />
                  </Grid>
                )}
                {r.notes && (
                  <Grid item xs={12}>
                    <Typography fontSize="0.78rem" color="text.secondary">Notas</Typography>
                    <Typography fontSize="0.88rem" sx={{ color: '#4a6080' }}>{r.notes}</Typography>
                  </Grid>
                )}
              </Grid>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button size="small" variant="outlined" color="success" startIcon={<CheckCircleIcon />}
                  onClick={() => updateStatus(r.id, 'confirmada')} disabled={r.status === 'confirmada'}>
                  Confirmar
                </Button>
                <Button size="small" variant="outlined" color="warning" startIcon={<PendingIcon />}
                  onClick={() => updateStatus(r.id, 'pendiente')} disabled={r.status === 'pendiente'}>
                  Pendiente
                </Button>
                <Button size="small" variant="outlined" color="error"
                  onClick={() => updateStatus(r.id, 'cancelada')} disabled={r.status === 'cancelada'}>
                  Cancelar
                </Button>
              </Box>
              <Typography fontSize="0.72rem" color="text.disabled" sx={{ mt: 1 }}>
                {new Date(r.created_at).toLocaleString('es-CL')}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

// ─── Quotes List ───────────────────────────────────────────────────────────
function QuotesList() {
  const [quotes, setQuotes] = useState([])

  const fetchQuotes = useCallback(async () => {
    const { data } = await supabase.from('quotes').select('*').order('created_at', { ascending: false })
    if (data) setQuotes(data)
  }, [])

  useEffect(() => {
    fetchQuotes()
    const channel = supabase.channel('quotes-admin')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'quotes' }, fetchQuotes)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [fetchQuotes])

  const updateStatus = async (id, status) => {
    await supabase.from('quotes').update({ status }).eq('id', id)
  }

  if (quotes.length === 0) {
    return (
      <Card sx={{ textAlign: 'center', py: 6 }}>
        <MessageIcon sx={{ fontSize: 48, color: '#ccc', mb: 2 }} />
        <Typography color="text.secondary">No hay cotizaciones aún.</Typography>
      </Card>
    )
  }

  return (
    <Grid container spacing={2}>
      {quotes.map((q) => (
        <Grid item xs={12} md={6} key={q.id}>
          <Card sx={{ p: 0.5 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                <Box>
                  <Typography fontWeight={700} fontSize="1.05rem">{q.name}</Typography>
                  <Typography color="text.secondary" fontSize="0.85rem">{q.phone}</Typography>
                </Box>
                <Chip label={q.status} color={statusColor[q.status] || 'default'} size="small" sx={{ fontWeight: 600 }} />
              </Box>
              <Divider sx={{ mb: 1.5 }} />
              {q.car_model && (
                <Box sx={{ mb: 1 }}>
                  <Typography fontSize="0.78rem" color="text.secondary">Auto</Typography>
                  <Typography fontWeight={500} fontSize="0.9rem">{q.car_model}</Typography>
                </Box>
              )}
              <Box sx={{ mb: 2 }}>
                <Typography fontSize="0.78rem" color="text.secondary">Mensaje</Typography>
                <Typography fontSize="0.9rem" sx={{ color: '#0d2137', lineHeight: 1.6 }}>{q.description}</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button size="small" variant="outlined" color="success" startIcon={<CheckCircleIcon />}
                  onClick={() => updateStatus(q.id, 'atendido')} disabled={q.status === 'atendido'}>
                  Atendido
                </Button>
                <Button size="small" variant="outlined" color="info"
                  onClick={() => updateStatus(q.id, 'nuevo')} disabled={q.status === 'nuevo'}>
                  Marcar nuevo
                </Button>
              </Box>
              <Typography fontSize="0.72rem" color="text.disabled" sx={{ mt: 1 }}>
                {new Date(q.created_at).toLocaleString('es-CL')}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

// ─── Main Admin Page ───────────────────────────────────────────────────────
export default function Admin() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loggingIn, setLoggingIn] = useState(false)
  const [tab, setTab] = useState(0)
  const [pendingCount, setPendingCount] = useState(0)
  const [newCount, setNewCount] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!user) return
    const fetchCounts = async () => {
      const { data: r } = await supabase.from('reservations').select('status').eq('status', 'pendiente')
      const { data: q } = await supabase.from('quotes').select('status').eq('status', 'nuevo')
      setPendingCount(r?.length || 0)
      setNewCount(q?.length || 0)
    }
    fetchCounts()
    const ch = supabase.channel('badge-counts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reservations' }, fetchCounts)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'quotes' }, fetchCounts)
      .subscribe()
    return () => supabase.removeChannel(ch)
  }, [user])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoggingIn(true)
    setLoginError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setLoginError('Correo o contraseña incorrectos.')
    setLoggingIn(false)
  }

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <CircularProgress size={48} />
      </Box>
    )
  }

  if (!user) {
    return (
      <Box sx={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(135deg, #071524 0%, #0d2137 100%)',
      }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Card sx={{ maxWidth: 420, width: '90vw', p: 1 }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Box component="img" src="/images/logo.jpeg" alt="Logo"
                  sx={{ width: 80, height: 80, borderRadius: '50%', border: '3px solid #FFB300', mb: 2 }} />
                <Typography variant="h5" fontWeight={800} color="primary">Panel Admin</Typography>
                <Typography color="text.secondary" fontSize="0.9rem">Dr. Focos Laguna Azul</Typography>
              </Box>
              <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <TextField
                  label="Correo electrónico" type="email" fullWidth required
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
                <TextField
                  label="Contraseña" type="password" fullWidth required
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                {loginError && <Alert severity="error">{loginError}</Alert>}
                <Button
                  type="submit" variant="contained" color="primary" size="large" fullWidth
                  disabled={loggingIn}
                  startIcon={loggingIn ? <CircularProgress size={18} color="inherit" /> : null}
                >
                  {loggingIn ? 'Iniciando sesión...' : 'Ingresar'}
                </Button>
              </Box>
              <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/')}
                fullWidth sx={{ mt: 2, color: '#4a6080' }}
              >
                Volver al sitio
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </Box>
    )
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Box sx={{ backgroundColor: '#0d2137', color: '#fff', py: 2, px: 3, position: 'sticky', top: 0, zIndex: 100 }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton onClick={() => navigate('/')} sx={{ color: 'rgba(255,255,255,0.6)', '&:hover': { color: '#FFB300' } }}>
              <ArrowBackIcon />
            </IconButton>
            <Box component="img" src="/images/logo.jpeg" alt="Logo"
              sx={{ width: 36, height: 36, borderRadius: '50%', border: '2px solid #FFB300' }} />
            <Box>
              <Typography fontWeight={700} fontSize="0.95rem">Panel Administración</Typography>
              <Typography fontSize="0.72rem" sx={{ color: 'rgba(255,255,255,0.5)' }}>{user.email}</Typography>
            </Box>
          </Box>
          <Button
            startIcon={<LogoutIcon />}
            onClick={() => supabase.auth.signOut()}
            sx={{ color: 'rgba(255,255,255,0.6)', '&:hover': { color: '#FFB300' } }}
          >
            Salir
          </Button>
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 0 }}>
          <Tabs value={tab} onChange={(_, v) => setTab(v)} textColor="primary" indicatorColor="secondary">
            <Tab label={
              <Badge badgeContent={pendingCount} color="warning" max={99}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pr: pendingCount > 0 ? 1.5 : 0 }}>
                  <CalendarMonthIcon fontSize="small" /> Reservas
                </Box>
              </Badge>
            } />
            <Tab label={
              <Badge badgeContent={newCount} color="info" max={99}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pr: newCount > 0 ? 1.5 : 0 }}>
                  <MessageIcon fontSize="small" /> Cotizaciones
                </Box>
              </Badge>
            } />
            <Tab label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocalOfferIcon fontSize="small" /> Descuentos
              </Box>
            } />
          </Tabs>
        </Box>
        <TabPanel value={tab} index={0}><ReservationsList /></TabPanel>
        <TabPanel value={tab} index={1}><QuotesList /></TabPanel>
        <TabPanel value={tab} index={2}><DiscountManager /></TabPanel>
      </Container>
    </Box>
  )
}
