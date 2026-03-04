
-- Create public storage buckets for board member photos and sponsor logos
INSERT INTO storage.buckets (id, name, public) VALUES ('board-photos', 'board-photos', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('sponsor-logos', 'sponsor-logos', true);

-- Allow anyone to view board photos
CREATE POLICY "Anyone can view board photos"
ON storage.objects FOR SELECT
USING (bucket_id = 'board-photos');

-- Admins can upload board photos
CREATE POLICY "Admins can upload board photos"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'board-photos' AND public.has_role(auth.uid(), 'admin'));

-- Admins can update board photos
CREATE POLICY "Admins can update board photos"
ON storage.objects FOR UPDATE
USING (bucket_id = 'board-photos' AND public.has_role(auth.uid(), 'admin'));

-- Admins can delete board photos
CREATE POLICY "Admins can delete board photos"
ON storage.objects FOR DELETE
USING (bucket_id = 'board-photos' AND public.has_role(auth.uid(), 'admin'));

-- Allow anyone to view sponsor logos
CREATE POLICY "Anyone can view sponsor logos"
ON storage.objects FOR SELECT
USING (bucket_id = 'sponsor-logos');

-- Admins can upload sponsor logos
CREATE POLICY "Admins can upload sponsor logos"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'sponsor-logos' AND public.has_role(auth.uid(), 'admin'));

-- Admins can update sponsor logos
CREATE POLICY "Admins can update sponsor logos"
ON storage.objects FOR UPDATE
USING (bucket_id = 'sponsor-logos' AND public.has_role(auth.uid(), 'admin'));

-- Admins can delete sponsor logos
CREATE POLICY "Admins can delete sponsor logos"
ON storage.objects FOR DELETE
USING (bucket_id = 'sponsor-logos' AND public.has_role(auth.uid(), 'admin'));
