-- Internship applications with structured tracking, plus a private resume bucket.

CREATE TABLE IF NOT EXISTS public.internship_applications (
  id uuid PRIMARY KEY,
  status text NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'reviewing', 'shortlisted', 'interview', 'offer', 'rejected', 'archived')),
  track text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  college text,
  study_year text,
  portfolio text,
  note text NOT NULL,
  resume_path text,
  resume_name text,
  resume_size integer,
  resume_type text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS internship_applications_created_at_idx
  ON public.internship_applications (created_at DESC);

CREATE INDEX IF NOT EXISTS internship_applications_status_idx
  ON public.internship_applications (status);

GRANT INSERT ON public.internship_applications TO anon, authenticated;
GRANT ALL ON public.internship_applications TO service_role;

ALTER TABLE public.internship_applications ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'internship_applications'
      AND policyname = 'Visitors can submit internship applications'
  ) THEN
    CREATE POLICY "Visitors can submit internship applications"
      ON public.internship_applications
      FOR INSERT
      TO anon, authenticated
      WITH CHECK (true);
  END IF;
END
$$;

CREATE OR REPLACE FUNCTION public.touch_internship_applications_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS internship_applications_touch_updated_at ON public.internship_applications;
CREATE TRIGGER internship_applications_touch_updated_at
  BEFORE UPDATE ON public.internship_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_internship_applications_updated_at();

-- Private bucket: resumes are readable only through the dashboard / service role.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'internship-resumes',
  'internship-resumes',
  false,
  5242880,
  ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO UPDATE
  SET public = false,
      file_size_limit = EXCLUDED.file_size_limit,
      allowed_mime_types = EXCLUDED.allowed_mime_types;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Visitors can upload internship resumes'
  ) THEN
    CREATE POLICY "Visitors can upload internship resumes"
      ON storage.objects
      FOR INSERT
      TO anon, authenticated
      WITH CHECK (bucket_id = 'internship-resumes');
  END IF;
END
$$;
