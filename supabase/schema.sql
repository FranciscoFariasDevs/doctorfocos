-- ============================================================
-- Dr. Focos Laguna Azul — Supabase Schema
-- Corre este SQL en: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- 1. Tabla de reservas
CREATE TABLE IF NOT EXISTS reservations (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT NOT NULL,
  phone         TEXT NOT NULL,
  date          TEXT,
  time          TEXT,
  car_model     TEXT,
  notes         TEXT,
  discount_code TEXT,
  discount_percent INTEGER DEFAULT 0,
  status        TEXT DEFAULT 'pendiente',
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabla de cotizaciones / mensajes
CREATE TABLE IF NOT EXISTS quotes (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  phone       TEXT NOT NULL,
  car_model   TEXT,
  description TEXT NOT NULL,
  status      TEXT DEFAULT 'nuevo',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabla de códigos de descuento
CREATE TABLE IF NOT EXISTS discounts (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code        TEXT UNIQUE NOT NULL,
  discount    INTEGER NOT NULL CHECK (discount > 0 AND discount <= 100),
  valid_from  TIMESTAMPTZ NOT NULL,
  valid_to    TIMESTAMPTZ NOT NULL,
  description TEXT,
  active      BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE discounts ENABLE ROW LEVEL SECURITY;

-- Público puede INSERTAR reservas (formulario del cliente)
CREATE POLICY "Public insert reservations" ON reservations
  FOR INSERT TO anon WITH CHECK (true);

-- Público puede INSERTAR cotizaciones (formulario del cliente)
CREATE POLICY "Public insert quotes" ON quotes
  FOR INSERT TO anon WITH CHECK (true);

-- Público puede LEER descuentos (para validar código al reservar)
CREATE POLICY "Public read discounts" ON discounts
  FOR SELECT TO anon USING (true);

-- Admin (autenticado) tiene acceso completo a todo
CREATE POLICY "Auth full reservations" ON reservations
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Auth full quotes" ON quotes
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Auth full discounts" ON discounts
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================================
-- Realtime (para que el panel admin se actualice en vivo)
-- ============================================================
ALTER PUBLICATION supabase_realtime ADD TABLE reservations;
ALTER PUBLICATION supabase_realtime ADD TABLE quotes;
ALTER PUBLICATION supabase_realtime ADD TABLE discounts;
