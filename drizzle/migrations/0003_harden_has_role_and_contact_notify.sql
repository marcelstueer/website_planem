ALTER TABLE public.contact_requests ADD COLUMN notified_at timestamptz;
UPDATE public.contact_requests SET notified_at = created_at WHERE notified_at IS NULL;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(
    _user_id = (SELECT auth.uid())
    AND EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role),
    false
  )
$$;