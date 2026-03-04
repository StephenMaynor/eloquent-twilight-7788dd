
-- Tighten vendor_booths insert to require a valid registration_id
DROP POLICY "Anyone can insert vendor booths" ON public.vendor_booths;
CREATE POLICY "Anyone can insert vendor booths"
  ON public.vendor_booths FOR INSERT
  WITH CHECK (
    registration_id IS NOT NULL AND
    booth_quantity > 0
  );
