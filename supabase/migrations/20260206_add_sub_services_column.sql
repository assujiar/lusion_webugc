-- ============================================================================
-- MIGRATION: Add sub_services column and update service types
-- ============================================================================
-- This migration adds support for sub-services in the leads table and
-- ensures the service_interest values match the application's service types.

-- Add sub_services column to leads table
ALTER TABLE public.leads
ADD COLUMN IF NOT EXISTS sub_services TEXT[] DEFAULT '{}';

-- Add comment for documentation
COMMENT ON COLUMN public.leads.sub_services IS 'Array of selected sub-service IDs based on service type';

-- Create index for sub_services for efficient queries
CREATE INDEX IF NOT EXISTS idx_leads_sub_services ON public.leads USING GIN(sub_services);

-- Update service_interest comment to reflect the current service types
COMMENT ON COLUMN public.leads.service_interest IS 'Service type: international, domestic, project, b3, medical';

-- ============================================================================
-- SERVICE TYPES REFERENCE
-- ============================================================================
-- The following service types are supported:
--
-- 1. international - International Shipping
--    Sub-services: air-freight, sea-freight-fcl, sea-freight-lcl, cross-border,
--                  customs-clearance, door-to-door, consolidation
--
-- 2. domestic - Domestic Shipping
--    Sub-services: trucking, inter-island, domestic-air, express-delivery,
--                  distribution, last-mile
--
-- 3. project - Project / Special Cargo
--    Sub-services: heavy-lift, oversized-cargo, breakbulk, ro-ro, crane-service,
--                  rigging, route-survey, escort-service
--
-- 4. b3 - Hazardous Materials (B3)
--    Sub-services: class-1-explosives, class-2-gases, class-3-flammable,
--                  class-4-solids, class-5-oxidizers, class-6-toxic,
--                  class-7-radioactive, class-8-corrosive, class-9-misc,
--                  b3-documentation, b3-storage
--
-- 5. medical - Medical / Pharmaceutical
--    Sub-services: cold-chain-2-8, cold-chain-frozen, cold-chain-ultra,
--                  ambient-controlled, vaccine-logistics, medical-devices,
--                  pharmaceutical, lab-samples, gdp-compliant
-- ============================================================================

-- Update route_catalog service_type check constraint to include all service types
-- First drop the existing constraint
ALTER TABLE public.route_catalog
DROP CONSTRAINT IF EXISTS route_catalog_service_type_check;

-- Add updated constraint with all service types
ALTER TABLE public.route_catalog
ADD CONSTRAINT route_catalog_service_type_check
CHECK (service_type IN ('international', 'domestic', 'project', 'b3', 'medical', 'warehouse'));

-- ============================================================================
-- MIGRATION FOR EXISTING DATA (if any)
-- ============================================================================
-- Map old service values to new ones (if needed)
-- This is a safe operation that only updates if there are mismatches

-- Update any legacy 'import-dtd' to 'international'
UPDATE public.leads
SET service_interest = 'international'
WHERE service_interest = 'import-dtd';

-- Update any legacy 'charter' to 'international'
UPDATE public.leads
SET service_interest = 'international'
WHERE service_interest = 'charter';

-- Update any legacy 'warehouse' contact form entries to keep as-is
-- (warehouse is a valid service type but contact form mapped subjects to it incorrectly)
-- Note: We'll leave these as-is since they're from contact form, not quote wizard
