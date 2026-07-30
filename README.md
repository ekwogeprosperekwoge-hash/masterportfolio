# Portfolio Masterclass

A premium masterclass-level portfolio platform with a cinematic public portfolio website and a secure admin dashboard.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend:** Next.js Route Handlers (app/api/*)
- **Database & Auth:** Supabase (PostgreSQL, Auth, Storage)
- **Validation:** Zod
- **Forms:** React Hook Form
- **State:** Zustand (UI state only)
- **Styling:** Tailwind CSS (dark theme default, light mode ready)
- **Deployment:** Vercel (frontend/API), Supabase (database/storage)

## Project Structure

```
portfolio-masterclass/
├── frontend/          # Next.js application
│   ├── app/           # App Router pages and API routes
│   ├── components/    # UI components, sections, admin
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utilities, types, validations, Supabase clients
│   ├── store/         # Zustand stores
│   └── public/        # Static assets
├── backend/           # Database resources
│   └── sql/           # Migrations, RLS policies, seed data
└── README.md
```

## Getting Started

### 1. Clone and install

```bash
cd frontend
npm install
```

### 2. Set up Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run the migration files from `backend/sql/` in order:
   - `001_schema.sql` — creates all tables and triggers
   - `002_rls_policies.sql` — enables RLS and creates policies
   - `003_seed.sql` — inserts sample data
3. Create a Supabase storage bucket named `images` for file uploads

### 3. Configure environment variables

Copy `frontend/.env.local` and fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 4. Set up admin authentication

In your Supabase dashboard, go to **Authentication > Users** and create an admin user with email/password.

### 5. Run the development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) for the public site.
Visit [http://localhost:3000/admin/login](http://localhost:3000/admin/login) for the admin dashboard.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript check |

## Features

### Public Portfolio
- Cinematic hero with animated particle background
- About, Skills, Experience, Education, Certifications sections
- Featured Projects with filtering and search
- Project detail pages
- Blog/articles with markdown content
- Testimonials section
- Contact form storing messages in Supabase
- SEO optimization (metadata, Open Graph, sitemap, robots.txt)
- Fully responsive and accessible (WCAG AA)
- Dark theme with glassmorphism design

### Admin Dashboard
- Protected route at `/admin` with Supabase Auth
- Dashboard analytics cards with item counts
- Full CRUD management for all content types
- Image upload to Supabase Storage
- Draft/published status for projects and posts
- Contact message management with read/unread
- Collapsible sidebar navigation

## Deployment

### Vercel

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Supabase

Ensure all SQL migrations are run and storage buckets are created before deploying.

## Lighthouse Targets

The codebase is optimized for Lighthouse scores of 95+ across Performance, Accessibility, Best Practices, and SEO.
