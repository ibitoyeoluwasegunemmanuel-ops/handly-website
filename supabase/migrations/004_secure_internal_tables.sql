-- Protect internal identity, metrics and relationship data.
-- No public policies are added: access must go through a trusted server-side
-- admin/service workflow or a future authenticated, ownership-scoped policy.

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.waitlist_to_users ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.users FROM anon, authenticated;
REVOKE ALL ON TABLE public.metrics FROM anon, authenticated;
REVOKE ALL ON TABLE public.waitlist_to_users FROM anon, authenticated;

-- Views do not automatically inherit the table's RLS protection.
-- Remove public access to the metrics view until a safe reporting endpoint exists.
REVOKE ALL ON TABLE public.latest_metrics FROM anon, authenticated;
