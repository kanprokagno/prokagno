REVOKE ALL PRIVILEGES ON TABLE public.blogs, public.courses FROM anon, authenticated;
GRANT SELECT ON TABLE public.blogs, public.courses TO anon, authenticated;
REVOKE ALL PRIVILEGES ON TABLE public.contact_submissions FROM anon, authenticated;
GRANT INSERT ON TABLE public.contact_submissions TO anon, authenticated;