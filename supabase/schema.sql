-- B2B GPS Routing and Delivery Management - Initial Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Companies table
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Users table (extends Supabase auth.users - id references auth.users(id))
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('driver', 'manager')),
  full_name TEXT NOT NULL
);

-- Routes table
CREATE TABLE routes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  driver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled'
);

-- Deliveries table
CREATE TABLE deliveries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  route_id UUID NOT NULL REFERENCES routes(id) ON DELETE CASCADE,
  address TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'delivered')),
  customer_signature_url TEXT
);

-- Indexes for common queries
CREATE INDEX idx_users_company_id ON users(company_id);
CREATE INDEX idx_routes_driver_id ON routes(driver_id);
CREATE INDEX idx_routes_date ON routes(date);
CREATE INDEX idx_deliveries_route_id ON deliveries(route_id);
CREATE INDEX idx_deliveries_status ON deliveries(status);

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE deliveries ENABLE ROW LEVEL SECURITY;

-- Companies: Users can only see their own company
CREATE POLICY "Users can view own company"
  ON companies FOR SELECT
  USING (
    id IN (SELECT company_id FROM users WHERE id = auth.uid())
  );

-- Users: Users can view other users in their company
CREATE POLICY "Users can view company users"
  ON users FOR SELECT
  USING (
    company_id IN (SELECT company_id FROM users WHERE id = auth.uid())
  );

-- Routes: Drivers see only their own routes; managers see all company routes
CREATE POLICY "Drivers see own routes"
  ON routes FOR SELECT
  USING (
    driver_id = auth.uid()
    OR
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'manager'
      AND u.company_id = (SELECT company_id FROM users WHERE id = routes.driver_id)
    )
  );

CREATE POLICY "Managers can manage company routes"
  ON routes FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'manager'
      AND u.company_id = (SELECT company_id FROM users WHERE id = routes.driver_id)
    )
  );

-- Deliveries: Drivers see only deliveries on their routes; managers see all company deliveries
CREATE POLICY "Drivers see own route deliveries"
  ON deliveries FOR SELECT
  USING (
    route_id IN (SELECT id FROM routes WHERE driver_id = auth.uid())
    OR
    EXISTS (
      SELECT 1 FROM users u
      JOIN routes r ON r.id = deliveries.route_id
      WHERE u.id = auth.uid() AND u.role = 'manager'
      AND u.company_id = (SELECT company_id FROM users WHERE id = r.driver_id)
    )
  );

CREATE POLICY "Drivers can update own deliveries"
  ON deliveries FOR UPDATE
  USING (
    route_id IN (SELECT id FROM routes WHERE driver_id = auth.uid())
  );

CREATE POLICY "Managers can manage company deliveries"
  ON deliveries FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users u
      JOIN routes r ON r.id = deliveries.route_id
      WHERE u.id = auth.uid() AND u.role = 'manager'
      AND u.company_id = (SELECT company_id FROM users WHERE id = r.driver_id)
    )
  );
