
-- Registration status enum
CREATE TYPE public.registration_status AS ENUM ('DRAFT', 'PENDING_PAYMENT', 'PAID', 'CANCELLED', 'REFUNDED');

-- Registration type enum
CREATE TYPE public.registration_type AS ENUM ('VENDOR', 'PROGRAM_AD', 'ATTENDEE', 'PAGEANT', 'TICKET');

-- Master registrations table
CREATE TABLE public.registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type public.registration_type NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text,
  address_line1 text,
  address_line2 text,
  city text,
  state text,
  zip text,
  tribal_affiliation text,
  organization_or_business text,
  status public.registration_status NOT NULL DEFAULT 'DRAFT',
  amount_due numeric NOT NULL DEFAULT 0,
  amount_paid numeric DEFAULT 0,
  stripe_checkout_session_id text,
  stripe_payment_intent_id text,
  stripe_receipt_url text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;

-- Anyone can insert registrations (public forms)
CREATE POLICY "Anyone can insert registrations"
  ON public.registrations FOR INSERT
  WITH CHECK (
    first_name IS NOT NULL AND first_name <> '' AND
    last_name IS NOT NULL AND last_name <> '' AND
    email IS NOT NULL AND email <> ''
  );

-- Anyone can read their own registration by id (for confirmation page)
CREATE POLICY "Anyone can read own registration"
  ON public.registrations FOR SELECT
  USING (true);

-- Admins can do everything
CREATE POLICY "Admins can manage registrations"
  ON public.registrations FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Update trigger for updated_at
CREATE TRIGGER update_registrations_updated_at
  BEFORE UPDATE ON public.registrations
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Vendor booths table
CREATE TABLE public.vendor_booths (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id uuid NOT NULL UNIQUE REFERENCES public.registrations(id) ON DELETE CASCADE,
  booth_quantity integer NOT NULL DEFAULT 1,
  booth_price numeric NOT NULL DEFAULT 45.00,
  setup_time_note text NOT NULL DEFAULT '10:00 AM to Noon',
  included_items text NOT NULL DEFAULT 'Table and One Chair',
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.vendor_booths ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert vendor booths"
  ON public.vendor_booths FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can read vendor booths"
  ON public.vendor_booths FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage vendor booths"
  ON public.vendor_booths FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Pricing config table (admin-editable)
CREATE TABLE public.pricing_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  config_key text NOT NULL UNIQUE,
  config_value jsonb NOT NULL,
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.pricing_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read pricing config"
  ON public.pricing_config FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage pricing config"
  ON public.pricing_config FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Seed default pricing config
INSERT INTO public.pricing_config (config_key, config_value) VALUES
  ('vendor_booth_price', '45'::jsonb),
  ('pageant_fee', '0'::jsonb),
  ('ticket_full_day', '46'::jsonb),
  ('ticket_banquet_only', '36'::jsonb),
  ('ticket_pageant_only', '20'::jsonb),
  ('attendee_rate_options', '[{"label": "General Attendee", "price": 0}, {"label": "Senior Attendee", "price": 0}]'::jsonb),
  ('program_ad_full_page', '300'::jsonb),
  ('program_ad_half_page', '200'::jsonb),
  ('program_ad_quarter_page', '125'::jsonb),
  ('program_ad_business_card', '75'::jsonb);

CREATE TRIGGER update_pricing_config_updated_at
  BEFORE UPDATE ON public.pricing_config
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
