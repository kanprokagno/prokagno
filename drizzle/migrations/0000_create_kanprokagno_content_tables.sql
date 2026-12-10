CREATE TABLE public.blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id text NOT NULL UNIQUE DEFAULT gen_random_uuid()::text,
  source_mongo_id text UNIQUE,
  title text NOT NULL,
  description text,
  content text,
  author text,
  image_url text,
  tags text[] NOT NULL DEFAULT '{}'::text[],
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.blogs TO anon, authenticated;
GRANT ALL ON public.blogs TO service_role;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read blog posts" ON public.blogs FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id text NOT NULL UNIQUE DEFAULT gen_random_uuid()::text,
  source_mongo_id text UNIQUE,
  title text NOT NULL,
  subtitle text,
  description text,
  content text,
  author text,
  instructor text,
  image_url text,
  duration text,
  price numeric(12, 2),
  seats_available integer,
  time_to_read text,
  published_at timestamptz,
  course_objectives jsonb NOT NULL DEFAULT '[]'::jsonb,
  course_outcomes jsonb NOT NULL DEFAULT '[]'::jsonb,
  course_syllabus jsonb NOT NULL DEFAULT '[]'::jsonb,
  guidelines jsonb,
  optional_content jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.courses TO anon, authenticated;
GRANT ALL ON public.courses TO service_role;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read training courses" ON public.courses FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_submissions TO anon, authenticated;
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can send contact messages" ON public.contact_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);