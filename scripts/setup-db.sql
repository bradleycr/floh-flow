-- Create markets table
CREATE TABLE markets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  address TEXT NOT NULL,
  opening_hours TEXT,
  website TEXT,
  phone TEXT,
  category TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Create check_ins table
CREATE TABLE check_ins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  market_id UUID NOT NULL REFERENCES markets(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL,
  crowd_level INTEGER CHECK (crowd_level >= 1 AND crowd_level <= 5),
  price_level INTEGER CHECK (price_level >= 1 AND price_level <= 5),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  notes TEXT,
  created_at TIMESTAMP DEFAULT now()
);

-- Create instagram_posts table
CREATE TABLE instagram_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  market_id UUID NOT NULL REFERENCES markets(id) ON DELETE CASCADE,
  instagram_url TEXT,
  image_url TEXT,
  caption TEXT,
  posted_at TIMESTAMP,
  fetched_at TIMESTAMP DEFAULT now()
);

-- Create live_status table
CREATE TABLE live_status (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  market_id UUID NOT NULL UNIQUE REFERENCES markets(id) ON DELETE CASCADE,
  status TEXT CHECK (status IN ('OPEN', 'CLOSED', 'LIKELY_OPEN', 'LIKELY_CLOSED', 'UNKNOWN')),
  last_checked TIMESTAMP DEFAULT now(),
  data_source TEXT,
  updated_at TIMESTAMP DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX idx_check_ins_market ON check_ins(market_id);
CREATE INDEX idx_instagram_posts_market ON instagram_posts(market_id);
CREATE INDEX idx_markets_coordinates ON markets(latitude, longitude);

-- Seed markets with 7 Berlin flea markets
INSERT INTO markets (name, description, latitude, longitude, address, opening_hours, website, category) VALUES
('RAW Gelande', 'Industrial flea market in former rail yard with vintage furniture, electronics, and clothing', 52.5289, 13.4385, 'Friedrichstraße 101-103, 10117 Berlin', 'Sundays 10:00-17:00', 'https://raw-gelande.de', 'Sunday Market'),
('Markthalle Neun Flohmarkt', 'Street food and flea market combining local vendors with vintage finds', 52.4996, 13.4346, 'Eisenbahnstraße 42-48, 12099 Berlin', 'Thursday 17:00-21:00, Sunday 8:00-17:00', 'https://markthalleneun.de', 'Mixed'),
('Antik & Flohmarkt am Ostbahnhof', 'Classic antique and flea market near Ostbahnhof with furniture and vintage items', 52.5104, 13.4540, 'An der Spree 3, 10178 Berlin', 'Weekends 10:00-17:00', 'https://ostbahnhof-flohmarkt.de', 'Antique'),
('Boxhagener Platz Flohmarkt', 'Charming neighborhood flea market with vintage clothing, records, and collectibles', 52.4773, 13.4509, 'Boxhagener Platz, 10245 Berlin', 'Sundays 8:00-16:00', 'https://friedrichshain.de', 'Neighborhood'),
('Treptower Park Flohmarkt', 'Large flea market in scenic park with diverse vendors and vintage treasures', 52.4868, 13.4603, 'Treptower Park, 12435 Berlin', 'Weekends 10:00-17:00', 'https://treptower-park.de', 'Park Market'),
('Kreuzkoelln Flea Market', 'Underground flea market scene with alternative culture and unique finds', 52.4828, 13.4094, 'Kottbusser Damm, 10967 Berlin', 'Saturdays & Sundays 10:00-18:00', 'https://kreuzkolln-market.de', 'Alternative'),
('Tempelhofer Feld Weekend Market', 'Sprawling market in historic airport with everything from furniture to fashion', 52.4762, 13.3902, 'Tempelhofer Feld, 12101 Berlin', 'Weekends 8:00-17:00', 'https://tempelhofer-feld.de', 'Mixed');

-- Seed live_status with initial unknown status
INSERT INTO live_status (market_id, status, data_source)
SELECT id, 'UNKNOWN', 'initial' FROM markets;
