
-- Detail table for Program Book Ads
CREATE TABLE public.program_ads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  registration_id UUID NOT NULL UNIQUE REFERENCES public.registrations(id) ON DELETE CASCADE,
  ad_size TEXT NOT NULL,
  ad_price NUMERIC NOT NULL DEFAULT 0,
  artwork_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.program_ads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage program ads" ON public.program_ads FOR ALL
  USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can insert program ads" ON public.program_ads FOR INSERT
  WITH CHECK (registration_id IS NOT NULL AND ad_size IS NOT NULL AND ad_size <> '');

CREATE POLICY "Anyone can read program ads" ON public.program_ads FOR SELECT
  USING (true);

-- Detail table for Conference Tickets
CREATE TABLE public.conference_tickets (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  registration_id UUID NOT NULL UNIQUE REFERENCES public.registrations(id) ON DELETE CASCADE,
  ticket_type TEXT NOT NULL,
  ticket_price NUMERIC NOT NULL DEFAULT 0,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.conference_tickets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage conference tickets" ON public.conference_tickets FOR ALL
  USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can insert conference tickets" ON public.conference_tickets FOR INSERT
  WITH CHECK (registration_id IS NOT NULL AND ticket_type IS NOT NULL AND ticket_type <> '' AND quantity > 0);

CREATE POLICY "Anyone can read conference tickets" ON public.conference_tickets FOR SELECT
  USING (true);
