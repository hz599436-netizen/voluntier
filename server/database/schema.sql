
CREATE EXTENSION IF NOT EXISTS "pgcrypto";


CREATE TABLE users (
  uid SERIAL PRIMARY KEY,
  user_uuid UUID NOT NULL DEFAULT gen_random_uuid(),
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100),
  email VARCHAR(150) UNIQUE NOT NULL,
  password TEXT NOT NULL, 
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin','organization','volunteer')),
  postal_code VARCHAR(20),
  approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE opportunities (
  oid SERIAL PRIMARY KEY,
  org_id INT NOT NULL REFERENCES users(uid) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  address TEXT,
  postal_code VARCHAR(20),
  category VARCHAR(50),
  required_skills TEXT,
  capacity INT NOT NULL DEFAULT 1,
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP NOT NULL,
  is_recurring BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE signups (
  sid SERIAL PRIMARY KEY,
  opportunity_id INT NOT NULL REFERENCES opportunities(oid) ON DELETE CASCADE,
  volunteer_id INT NOT NULL REFERENCES users(uid) ON DELETE CASCADE,
  status VARCHAR(20) NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed','waitlisted','cancelled')),
  signed_up_at TIMESTAMP DEFAULT now(),
  UNIQUE(opportunity_id, volunteer_id)
);

CREATE TABLE hours_log (
  hid SERIAL PRIMARY KEY,
  signup_id INT NOT NULL REFERENCES signups(sid) ON DELETE CASCADE,
  hours_logged NUMERIC(5,2) NOT NULL CHECK (hours_logged > 0),
  verified BOOLEAN DEFAULT false,
  verified_by INT REFERENCES users(uid),
  logged_at TIMESTAMP DEFAULT now()
);

CREATE TABLE ratings (
  rid SERIAL PRIMARY KEY,
  signup_id INT NOT NULL REFERENCES signups(sid) ON DELETE CASCADE,
  rated_by INT NOT NULL REFERENCES users(uid),
  rated_user INT NOT NULL REFERENCES users(uid),
  score INT NOT NULL CHECK (score BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE notifications (
  nid SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(uid) ON DELETE CASCADE,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_opportunities_category ON opportunities(category);
CREATE INDEX idx_opportunities_postal_code ON opportunities(postal_code);
CREATE INDEX idx_signups_opportunity ON signups(opportunity_id);
CREATE INDEX idx_signups_volunteer ON signups(volunteer_id);
CREATE INDEX idx_hours_log_signup ON hours_log(signup_id);