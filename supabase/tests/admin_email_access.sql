-- Read-only regression tests for the live admin email rule.
-- Every row must return passed = true.
SELECT candidate_email, expected,
       public.is_approved_admin_email(candidate_email) AS actual,
       public.is_approved_admin_email(candidate_email) = expected AS passed
FROM (VALUES
  ('katrine@trailsquad.dk'::text, true),
  ('patrick@trailsquad.dk'::text, true),
  ('emil@trailsquad.dk'::text, true),
  ('KATRINE@TRAILSQUAD.DK'::text, true),
  ('unknown@trailsquad.dk'::text, false),
  ('katrine@trailsquad.dk.example.com'::text, false),
  (NULL::text, false)
) AS cases(candidate_email, expected);