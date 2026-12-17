CREATE OR REPLACE FUNCTION public.is_approved_admin_email(candidate_email text)
RETURNS boolean LANGUAGE sql IMMUTABLE SET search_path = public
AS $$
 SELECT coalesce(lower(candidate_email) IN ('patrick@trailsquad.dk', 'emil@trailsquad.dk', 'katrine@trailsquad.dk'), false);
$$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF public.is_approved_admin_email(NEW.email) THEN
    INSERT INTO public.profiles (id, role) VALUES (NEW.id, 'admin');
  ELSE
    INSERT INTO public.profiles (id, role) VALUES (NEW.id, 'user');
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.validate_admin_role()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_email text;
BEGIN
  SELECT email INTO user_email FROM auth.users WHERE id = NEW.id;
  IF NEW.role = 'admin' AND NOT public.is_approved_admin_email(user_email) THEN
    RAISE EXCEPTION 'Admin role can only be assigned to approved email addresses';
  END IF;
  RETURN NEW;
END;
$$;