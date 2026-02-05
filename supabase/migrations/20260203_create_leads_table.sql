-- Create leads table for quote wizard submissions
-- Migration: 20260203_create_leads_table.sql

CREATE TABLE IF NOT EXISTS public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Company & Contact Info
  company_name text NOT NULL,
  contact_name text,
  contact_email text NOT NULL,
  contact_phone text,

  -- Service & Quote Details
  service_interest text NOT NULL,
  sub_services text[] DEFAULT '{}',
  cargo_data jsonb DEFAULT '{}',
  route_data jsonb DEFAULT '{}',

  -- Lead Status
  status text NOT NULL DEFAULT 'new',

  -- UTM & Tracking
  utm jsonb DEFAULT '{}',

  -- Timestamps
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Add comments for documentation
COMMENT ON TABLE public.leads IS 'Quote wizard submissions and lead capture';
COMMENT ON COLUMN public.leads.service_interest IS 'Service type: international, domestic, project, b3, medical';
COMMENT ON COLUMN public.leads.sub_services IS 'Array of selected sub-service IDs based on service type';
COMMENT ON COLUMN public.leads.cargo_data IS 'Dynamic cargo details based on service type';
COMMENT ON COLUMN public.leads.route_data IS 'Origin/destination and route information';
COMMENT ON COLUMN public.leads.status IS 'Lead status: new, contacted, qualified, converted, lost';
COMMENT ON COLUMN public.leads.utm IS 'UTM parameters: source, medium, campaign, content, term, gclid, fbclid';

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_service_interest ON public.leads (service_interest);
CREATE INDEX IF NOT EXISTS idx_leads_sub_services ON public.leads USING GIN(sub_services);
CREATE INDEX IF NOT EXISTS idx_leads_email ON public.leads (contact_email);

-- Enable Row Level Security
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Create policy for service role (server-side only)
-- No public access - all operations via service role key on server
CREATE POLICY "Service role has full access" ON public.leads
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS update_leads_updated_at ON public.leads;
CREATE TRIGGER update_leads_updated_at
  BEFORE UPDATE ON public.leads
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
