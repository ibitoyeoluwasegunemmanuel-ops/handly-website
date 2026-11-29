-- Create the public waitlist table before the user-mapping migration references it.
-- Public visitors may submit a waitlist entry, but cannot read or enumerate entries.

CREATE TABLE IF NOT EXISTS public.waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(254) NOT NULL,
  phone VARCHAR(24) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('customer', 'worker', 'business')),
  state VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL,
  referral_code VARCHAR(50),
  referred_by VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS waitlist_email_unique_idx
  ON public.waitlist (LOWER(email));

CREATE UNIQUE INDEX IF NOT EXISTS waitlist_phone_unique_idx
  ON public.waitlist (phone);

ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.waitlist FROM anon, authenticated;
GRANT INSERT ON TABLE public.waitlist TO anon, authenticated;

DROP POLICY IF EXISTS "Allow public waitlist submissions" ON public.waitlist;
CREATE POLICY "Allow public waitlist submissions"
  ON public.waitlist
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(email)) BETWEEN 3 AND 254
    AND char_length(trim(phone)) BETWEEN 7 AND 24
    AND type IN ('customer', 'worker', 'business')
    AND char_length(trim(state)) BETWEEN 2 AND 100
    AND char_length(trim(city)) BETWEEN 2 AND 100
  );
