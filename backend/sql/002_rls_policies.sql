-- ============================================================
-- Row Level Security Policies
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- PROFILES
-- ============================================================
CREATE POLICY "Public read profile" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Admin full access profile" ON profiles
  USING (auth.role() = 'authenticated');

-- ============================================================
-- PROJECTS
-- ============================================================
CREATE POLICY "Public read published projects" ON projects
  FOR SELECT USING (status = 'published' OR auth.role() = 'authenticated');

CREATE POLICY "Admin insert projects" ON projects
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin update projects" ON projects
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Admin delete projects" ON projects
  FOR DELETE USING (auth.role() = 'authenticated');

-- ============================================================
-- PROJECT IMAGES
-- ============================================================
CREATE POLICY "Public read project images" ON project_images
  FOR SELECT USING (true);

CREATE POLICY "Admin full access project images" ON project_images
  USING (auth.role() = 'authenticated');

-- ============================================================
-- SKILLS
-- ============================================================
CREATE POLICY "Public read skills" ON skills
  FOR SELECT USING (true);

CREATE POLICY "Admin full access skills" ON skills
  USING (auth.role() = 'authenticated');

-- ============================================================
-- EXPERIENCES
-- ============================================================
CREATE POLICY "Public read experiences" ON experiences
  FOR SELECT USING (true);

CREATE POLICY "Admin full access experiences" ON experiences
  USING (auth.role() = 'authenticated');

-- ============================================================
-- EDUCATION
-- ============================================================
CREATE POLICY "Public read education" ON education
  FOR SELECT USING (true);

CREATE POLICY "Admin full access education" ON education
  USING (auth.role() = 'authenticated');

-- ============================================================
-- CERTIFICATIONS
-- ============================================================
CREATE POLICY "Public read certifications" ON certifications
  FOR SELECT USING (true);

CREATE POLICY "Admin full access certifications" ON certifications
  USING (auth.role() = 'authenticated');

-- ============================================================
-- BLOG POSTS
-- ============================================================
CREATE POLICY "Public read published posts" ON blog_posts
  FOR SELECT USING (status = 'published' OR auth.role() = 'authenticated');

CREATE POLICY "Admin insert posts" ON blog_posts
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin update posts" ON blog_posts
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Admin delete posts" ON blog_posts
  FOR DELETE USING (auth.role() = 'authenticated');

-- ============================================================
-- TESTIMONIALS
-- ============================================================
CREATE POLICY "Public read testimonials" ON testimonials
  FOR SELECT USING (true);

CREATE POLICY "Admin full access testimonials" ON testimonials
  USING (auth.role() = 'authenticated');

-- ============================================================
-- CONTACT MESSAGES
-- ============================================================
CREATE POLICY "Public insert contact messages" ON contact_messages
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Public read own messages" ON contact_messages
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admin full access messages" ON contact_messages
  USING (auth.role() = 'authenticated');

-- ============================================================
-- SITE SETTINGS
-- ============================================================
CREATE POLICY "Public read site settings" ON site_settings
  FOR SELECT USING (true);

CREATE POLICY "Admin full access site settings" ON site_settings
  USING (auth.role() = 'authenticated');
