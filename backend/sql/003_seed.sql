-- ============================================================
-- Seed Data for Master Portfolio
-- ============================================================

-- Site Settings
INSERT INTO site_settings (key, value) VALUES
  ('site_name', '"Portfolio Masterclass"'),
  ('site_description', '"A premium masterclass-level portfolio platform"'),
  ('site_keywords', '["portfolio", "developer", "designer", "masterclass"]'),
  ('theme_color', '"#0f0f0f"'),
  ('accent_color', '"#6366f1"'),
  ('ga_id', '""');

-- Profile
INSERT INTO profiles (full_name, headline, summary, email, available_for_hire)
VALUES (
  'Alex Morgan',
  'Senior Full-Stack Developer & UI Architect',
  'Building exceptional digital experiences with 8+ years of expertise in modern web technologies. Passionate about clean code, elegant design, and performant applications.',
  'hello@alexmorgan.dev',
  true
);

-- Skills
INSERT INTO skills (name, category, proficiency, sort_order) VALUES
  ('React', 'Frontend', 95, 1),
  ('Next.js', 'Frontend', 92, 2),
  ('TypeScript', 'Frontend', 90, 3),
  ('Tailwind CSS', 'Frontend', 88, 4),
  ('Node.js', 'Backend', 85, 5),
  ('PostgreSQL', 'Backend', 80, 6),
  ('GraphQL', 'Backend', 78, 7),
  ('Docker', 'DevOps', 75, 8),
  ('AWS', 'DevOps', 72, 9),
  ('Figma', 'Design', 70, 10);

-- Experiences
INSERT INTO experiences (company, role, description, start_date, current, sort_order) VALUES
  ('TechCorp Inc.', 'Senior Frontend Engineer', 'Led the frontend architecture for a SaaS platform serving 50k+ users. Migrated from CRA to Next.js, improving Lighthouse scores by 35 points.', '2022-03-01', true, 1),
  ('StartupXYZ', 'Full-Stack Developer', 'Built and shipped 3 major product features from concept to deployment. Reduced API response times by 60% through query optimization.', '2020-01-15', false, 2),
  ('DesignStudio', 'Junior Developer', 'Developed responsive websites and web applications for 20+ clients across various industries.', '2018-06-01', false, 3);

-- Education
INSERT INTO education (institution, degree, field, start_date, end_date, gpa, sort_order) VALUES
  ('MIT', 'B.S.', 'Computer Science', '2014-09-01', '2018-06-01', '3.9', 1),
  ('Stanford Online', 'Certificate', 'Advanced Machine Learning', '2019-01-01', '2019-12-01', null, 2);

-- Certifications
INSERT INTO certifications (title, issuer, issue_date, sort_order) VALUES
  ('AWS Certified Solutions Architect', 'Amazon Web Services', '2023-06-15', 1),
  ('Google Cloud Professional Developer', 'Google Cloud', '2022-11-20', 2),
  ('Meta Front-End Developer Certificate', 'Meta', '2021-08-10', 3);

-- Projects
INSERT INTO projects (title, slug, description, content, tech_stack, featured, status, sort_order) VALUES
  (
    'E-Commerce Platform',
    'ecommerce-platform',
    'A full-featured e-commerce platform with real-time inventory, payment processing, and admin dashboard.',
    '# E-Commerce Platform\n\nA comprehensive e-commerce solution built with modern technologies.\n\n## Features\n- Real-time inventory management\n- Stripe payment integration\n- Admin dashboard with analytics\n- Responsive design\n- SEO optimized',
    ARRAY['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    true, 'published', 1
  ),
  (
    'Task Management App',
    'task-management-app',
    'A collaborative task management application with drag-and-drop, real-time updates, and team features.',
    '# Task Management App\n\nA collaborative tool for teams to manage projects efficiently.\n\n## Features\n- Drag-and-drop interface\n- Real-time collaboration\n- Team management\n- Calendar integration',
    ARRAY['React', 'Node.js', 'Socket.io', 'MongoDB'],
    true, 'published', 2
  ),
  (
    'Portfolio Masterclass',
    'portfolio-masterclass',
    'A premium portfolio platform with cinematic animations and a powerful admin dashboard.',
    '# Portfolio Masterclass\n\nA masterclass-level portfolio platform.\n\n## Features\n- Cinematic hero section\n- Blog with rich text editing\n- Admin dashboard\n- Supabase integration',
    ARRAY['Next.js', 'TypeScript', 'Supabase', 'Framer Motion', 'shadcn/ui'],
    true, 'published', 3
  );

-- Project images
INSERT INTO project_images (project_id, url, alt, sort_order)
SELECT id, '/images/project-placeholder.jpg', p.title || ' screenshot', 1
FROM projects p;

-- Blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, tags, status, published_at) VALUES
  (
    'Building Performant Next.js Applications',
    'building-performant-nextjs-apps',
    'Learn the key strategies for building high-performance Next.js applications that score 95+ on Lighthouse.',
    '# Building Performant Next.js Applications\n\nPerformance is not just a feature—it''s a necessity.\n\n## Key Strategies\n\n### 1. Optimize Images\nUse Next.js Image component for automatic optimization.\n\n### 2. Code Splitting\nLeverage dynamic imports to reduce bundle size.\n\n### 3. Caching\nImplement proper caching strategies at every level.',
    ARRAY['Next.js', 'Performance', 'Web Development'],
    'published', now() - interval '7 days'
  );

-- Testimonials
INSERT INTO testimonials (name, role, company, content, rating, featured, sort_order) VALUES
  ('Sarah Chen', 'CTO', 'TechCorp Inc.', 'One of the best developers I''ve worked with. Delivered complex features on time with exceptional code quality.', 5, true, 1),
  ('Marcus Johnson', 'Product Manager', 'StartupXYZ', 'Alex transformed our frontend architecture. Our team''s productivity increased by 40% after the migration.', 5, true, 2),
  ('Emily Rodriguez', 'Design Lead', 'DesignStudio', 'A rare combination of technical excellence and design sensibility. Every pixel was perfectly placed.', 5, true, 3);
