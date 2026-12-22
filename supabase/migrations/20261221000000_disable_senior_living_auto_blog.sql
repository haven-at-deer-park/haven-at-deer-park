-- Disable the legacy Nov 10 pg_cron auto-blog schedule (haven-daily-seo-blog).
-- Haven at Deer Park is a luxury vacation rental in Vernon, BC (9194 Tronson Road).
-- The public.blog_posts table is intentionally preserved (no destructive DROP).

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM cron.job WHERE jobname = 'haven-daily-seo-blog') THEN
    PERFORM cron.unschedule('haven-daily-seo-blog');
  END IF;
END $$;

COMMENT ON TABLE public.blog_posts IS
  'Legacy table preserved after disabling haven-daily-seo-blog pg_cron job on 2026-12-21.';
