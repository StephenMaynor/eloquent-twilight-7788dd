
CREATE TABLE public.princess_itinerary (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  event_date DATE NOT NULL,
  event_title TEXT NOT NULL,
  event_link TEXT,
  location_name TEXT NOT NULL,
  location_address TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  display_order INTEGER DEFAULT 0
);

ALTER TABLE public.princess_itinerary ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view princess itinerary"
  ON public.princess_itinerary FOR SELECT USING (true);

CREATE POLICY "Admins can manage princess itinerary"
  ON public.princess_itinerary FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
