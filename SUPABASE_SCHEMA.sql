-- ============================================
-- FREELANCE PAYMENT TRACKING SYSTEM
-- Supabase PostgreSQL Schema
-- ============================================

-- 1. USERS TABLE (from Supabase Auth)
-- This is auto-created by Supabase
-- Structure: id (uuid), email, created_at, ...

-- 2. CLIENT TABLE
CREATE TABLE IF NOT EXISTS client (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  company_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  country VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. FREELANCER TABLE
CREATE TABLE IF NOT EXISTS freelancer (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  bio TEXT,
  hourly_rate DECIMAL(10, 2),
  skills VARCHAR(500),  -- JSON or comma-separated
  resume_url VARCHAR(500),  -- URL to uploaded resume
  rating DECIMAL(3, 2) DEFAULT 0,
  total_hours DECIMAL(10, 2) DEFAULT 0,
  total_earned DECIMAL(10, 2) DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. PROJECT TABLE
CREATE TABLE IF NOT EXISTS project (
  id BIGSERIAL PRIMARY KEY,
  client_id BIGINT NOT NULL REFERENCES client(id) ON DELETE CASCADE,
  freelancer_id BIGINT REFERENCES freelancer(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  budget DECIMAL(10, 2),
  status VARCHAR(50) DEFAULT 'pending',  -- pending, in_progress, completed, cancelled
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. TASK TABLE
CREATE TABLE IF NOT EXISTS task (
  id BIGSERIAL PRIMARY KEY,
  project_id BIGINT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending',  -- pending, in_progress, completed
  priority VARCHAR(50) DEFAULT 'medium',  -- low, medium, high
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. TIME_LOG TABLE
CREATE TABLE IF NOT EXISTS time_log (
  id BIGSERIAL PRIMARY KEY,
  project_id BIGINT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  freelancer_id BIGINT NOT NULL REFERENCES freelancer(id) ON DELETE CASCADE,
  task_id BIGINT REFERENCES task(id) ON DELETE SET NULL,
  hours DECIMAL(10, 2) NOT NULL,
  description TEXT,
  log_date DATE NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',  -- pending, approved, rejected
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. INVOICE TABLE
CREATE TABLE IF NOT EXISTS invoice (
  id BIGSERIAL PRIMARY KEY,
  project_id BIGINT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  freelancer_id BIGINT NOT NULL REFERENCES freelancer(id) ON DELETE CASCADE,
  client_id BIGINT NOT NULL REFERENCES client(id) ON DELETE CASCADE,
  total_hours DECIMAL(10, 2),
  hourly_rate DECIMAL(10, 2),
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',  -- pending, sent, approved, rejected
  invoice_date DATE NOT NULL,
  due_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. PAYMENT TABLE
CREATE TABLE IF NOT EXISTS payment (
  id BIGSERIAL PRIMARY KEY,
  invoice_id BIGINT NOT NULL REFERENCES invoice(id) ON DELETE CASCADE,
  freelancer_id BIGINT NOT NULL REFERENCES freelancer(id) ON DELETE CASCADE,
  client_id BIGINT NOT NULL REFERENCES client(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(100),  -- credit_card, bank_transfer, paypal, etc.
  status VARCHAR(50) DEFAULT 'pending',  -- pending, completed, failed, refunded
  transaction_id VARCHAR(255),
  payment_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

ALTER TABLE client ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'client';
ALTER TABLE freelancer ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'freelancer';

CREATE INDEX IF NOT EXISTS idx_client_user_id ON client(user_id);
CREATE INDEX IF NOT EXISTS idx_freelancer_user_id ON freelancer(user_id);
CREATE INDEX IF NOT EXISTS idx_project_client_id ON project(client_id);
CREATE INDEX IF NOT EXISTS idx_project_freelancer_id ON project(freelancer_id);
CREATE INDEX IF NOT EXISTS idx_task_project_id ON task(project_id);
CREATE INDEX IF NOT EXISTS idx_timelog_project_id ON time_log(project_id);
CREATE INDEX IF NOT EXISTS idx_timelog_freelancer_id ON time_log(freelancer_id);
CREATE INDEX IF NOT EXISTS idx_invoice_project_id ON invoice(project_id);
CREATE INDEX IF NOT EXISTS idx_invoice_freelancer_id ON invoice(freelancer_id);
CREATE INDEX IF NOT EXISTS idx_payment_invoice_id ON payment(invoice_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE client ENABLE ROW LEVEL SECURITY;
ALTER TABLE freelancer ENABLE ROW LEVEL SECURITY;
ALTER TABLE project ENABLE ROW LEVEL SECURITY;
ALTER TABLE task ENABLE ROW LEVEL SECURITY;
ALTER TABLE time_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment ENABLE ROW LEVEL SECURITY;

-- Clients can only see their own data
CREATE POLICY "Clients can view own data"
ON client FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Clients can update own data"
ON client FOR UPDATE
USING (auth.uid() = user_id);

-- Freelancers can only see their own data
CREATE POLICY "Freelancers can view own data"
ON freelancer FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Freelancers can update own data"
ON freelancer FOR UPDATE
USING (auth.uid() = user_id);

-- Projects visible to involved client/freelancer
CREATE POLICY "Users can view own projects"
ON project FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM client WHERE client.id = project.client_id AND client.user_id = auth.uid()
  )
  OR
  EXISTS (
    SELECT 1 FROM freelancer WHERE freelancer.id = project.freelancer_id AND freelancer.user_id = auth.uid()
  )
);

-- ============================================
-- INSERT DEFAULT DATA (OPTIONAL)
-- ============================================

-- Example: Insert test data (comment out for production)
/*
INSERT INTO client (user_id, company_name, email) VALUES 
('test-client-uuid', 'Tech Solutions Inc', 'client@example.com');

INSERT INTO freelancer (user_id, full_name, email, hourly_rate, skills) VALUES 
('test-freelancer-uuid', 'John Developer', 'freelancer@example.com', 50.00, 'React, Node.js, Python');
*/

-- ============================================
-- NOTES FOR SUPABASE SETUP
-- ============================================

/*
1. Go to Supabase Dashboard
2. Click "SQL Editor" in left sidebar
3. Create new query
4. Copy and paste this entire SQL
5. Click "Run" button
6. Tables will be created automatically

Alternative: Use Supabase Studio
1. Go to "Database" → "Tables"
2. Click "Create Table" for each table
3. Add columns as shown above

RLS Policies:
- Currently set to basic read/write for own data
- Modify policies based on your business logic
- Test thoroughly before production

Foreign Keys:
- All tables have proper foreign key relationships
- ON DELETE CASCADE ensures data integrity
- Indexes created for performance
*/
