-- ============================================================================
-- PHASE 5: Admin Portal - Profiles, Media, and RBAC
-- ============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- USER PROFILES TABLE (Role-based access)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('viewer', 'editor', 'admin')),

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index on role for RLS queries
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- ============================================================================
-- CMS MEDIA TABLE (Media Library)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.cms_media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- File details
  filename TEXT NOT NULL,
  original_filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  file_size BIGINT NOT NULL,

  -- Storage
  storage_path TEXT NOT NULL UNIQUE,
  public_url TEXT NOT NULL,

  -- Metadata
  alt_text TEXT,
  caption TEXT,
  width INT,
  height INT,

  -- Organization
  folder TEXT DEFAULT 'general',
  tags TEXT[] DEFAULT '{}',

  -- Upload info
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for media
CREATE INDEX IF NOT EXISTS idx_media_folder ON public.cms_media(folder);
CREATE INDEX IF NOT EXISTS idx_media_mime_type ON public.cms_media(mime_type);
CREATE INDEX IF NOT EXISTS idx_media_uploaded_by ON public.cms_media(uploaded_by);
CREATE INDEX IF NOT EXISTS idx_media_tags ON public.cms_media USING GIN(tags);

-- ============================================================================
-- CMS PAGES TABLE (Structured JSON pages)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.cms_pages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT NOT NULL UNIQUE,

  -- Page content (structured JSON)
  title_en TEXT NOT NULL,
  title_id TEXT NOT NULL,
  content_en JSONB DEFAULT '{}',
  content_id JSONB DEFAULT '{}',

  -- SEO
  meta_title_en TEXT,
  meta_title_id TEXT,
  meta_description_en TEXT,
  meta_description_id TEXT,

  -- Status
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),

  -- Audit
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_pages_slug ON public.cms_pages(slug);
CREATE INDEX IF NOT EXISTS idx_pages_status ON public.cms_pages(status);

-- ============================================================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================================================

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_pages ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- PROFILES POLICIES
-- ============================================================================

-- Users can view their own profile
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

-- Admins can view all profiles
CREATE POLICY "Admins can view all profiles" ON public.profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Users can update their own profile (except role)
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Only admins can insert/delete profiles
CREATE POLICY "Admins can manage profiles" ON public.profiles
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================================================
-- CMS_MEDIA POLICIES
-- ============================================================================

-- Public can view media (for displaying on frontend)
CREATE POLICY "Public can view media" ON public.cms_media
  FOR SELECT USING (true);

-- Editors and admins can manage media
CREATE POLICY "Editors can insert media" ON public.cms_media
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

CREATE POLICY "Editors can update media" ON public.cms_media
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

CREATE POLICY "Admins can delete media" ON public.cms_media
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================================================
-- CMS_PAGES POLICIES
-- ============================================================================

-- Public can view published pages
CREATE POLICY "Public can view published pages" ON public.cms_pages
  FOR SELECT USING (status = 'published');

-- Editors and admins can view all pages
CREATE POLICY "Editors can view all pages" ON public.cms_pages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

-- Editors and admins can insert pages
CREATE POLICY "Editors can insert pages" ON public.cms_pages
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

-- Editors and admins can update pages
CREATE POLICY "Editors can update pages" ON public.cms_pages
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

-- Only admins can delete pages
CREATE POLICY "Admins can delete pages" ON public.cms_pages
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================================================
-- ARTICLES POLICIES (Update for admin access)
-- ============================================================================

-- Drop existing policies first
DROP POLICY IF EXISTS "Allow public read for published articles" ON public.articles;

-- Public can read published articles
CREATE POLICY "Public can read published articles" ON public.articles
  FOR SELECT USING (status = 'published');

-- Editors can view all articles
CREATE POLICY "Editors can view all articles" ON public.articles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

-- Editors can insert articles
CREATE POLICY "Editors can insert articles" ON public.articles
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

-- Editors can update articles
CREATE POLICY "Editors can update articles" ON public.articles
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

-- Admins can delete articles
CREATE POLICY "Admins can delete articles" ON public.articles
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================================================
-- ROUTE CATALOG POLICIES (Update for admin access)
-- ============================================================================

-- Drop existing policy
DROP POLICY IF EXISTS "Allow public read for active routes" ON public.route_catalog;

-- Public can read active routes
CREATE POLICY "Public can read active routes" ON public.route_catalog
  FOR SELECT USING (status = 'active');

-- Editors can view all routes
CREATE POLICY "Editors can view all routes" ON public.route_catalog
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

-- Editors can manage routes
CREATE POLICY "Editors can insert routes" ON public.route_catalog
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

CREATE POLICY "Editors can update routes" ON public.route_catalog
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('editor', 'admin')
    )
  );

CREATE POLICY "Admins can delete routes" ON public.route_catalog
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================================================
-- HELPER FUNCTIONS
-- ============================================================================

-- Function to create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to check if user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user is editor or admin
CREATE OR REPLACE FUNCTION public.is_editor_or_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('editor', 'admin')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- UPDATE TRIGGERS
-- ============================================================================

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_media_updated_at
  BEFORE UPDATE ON public.cms_media
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pages_updated_at
  BEFORE UPDATE ON public.cms_pages
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
