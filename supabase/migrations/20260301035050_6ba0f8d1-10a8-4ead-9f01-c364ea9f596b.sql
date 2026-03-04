
-- Tighten the open INSERT policies with basic validation (non-empty required fields)
-- Drop and recreate with more specific checks

DROP POLICY "Anyone can register" ON public.conference_registrations;
CREATE POLICY "Anyone can register" ON public.conference_registrations
  FOR INSERT WITH CHECK (
    full_name IS NOT NULL AND full_name <> '' AND
    email IS NOT NULL AND email <> '' AND
    registration_type IS NOT NULL
  );

DROP POLICY "Anyone can submit donation" ON public.donations;
CREATE POLICY "Anyone can submit donation" ON public.donations
  FOR INSERT WITH CHECK (
    donor_name IS NOT NULL AND donor_name <> '' AND
    email IS NOT NULL AND email <> '' AND
    amount > 0
  );
