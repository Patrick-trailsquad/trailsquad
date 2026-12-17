-- quote_requests: public lead submissions may never claim a payment
DROP POLICY IF EXISTS "Anyone can insert quote requests" ON public.quote_requests;
CREATE POLICY "Anyone can submit unpaid quote requests"
ON public.quote_requests
FOR INSERT
TO anon, authenticated
WITH CHECK (
  payment_status IS NULL
  AND coalesce(source, 'form') NOT IN ('stripe_webhook', 'stripe_deposit')
  AND char_length(coalesce(source, '')) <= 100
  AND char_length(btrim(destination)) BETWEEN 1 AND 200
  AND char_length(btrim(full_name)) BETWEEN 1 AND 200
  AND char_length(email) <= 255
  AND char_length(coalesce(phone, '')) <= 40
  AND char_length(coalesce(preferred_distance, '')) <= 100
  AND char_length(coalesce(accommodation_preference, '')) <= 100
  AND coalesce(participants, 1) BETWEEN 1 AND 50
);

-- testimonials: public submissions must be well-formed and cannot impersonate a user
DROP POLICY IF EXISTS "Anyone can insert testimonials" ON public.testimonials;
CREATE POLICY "Anyone can submit a valid testimonial"
ON public.testimonials
FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'approved'
  AND rating BETWEEN 1 AND 5
  AND char_length(btrim(name)) BETWEEN 2 AND 100
  AND char_length(btrim(review)) BETWEEN 25 AND 5000
  AND char_length(coalesce(location, '')) <= 100
  AND char_length(distance) <= 50
  AND char_length(destination) <= 100
  AND (photo_url IS NULL OR coalesce(array_length(photo_url, 1), 0) <= 6)
  AND (user_id IS NULL OR user_id = (SELECT auth.uid()))
);

-- timeline_items: internal admin planning data, no public read
DROP POLICY IF EXISTS "Anyone can view timeline items" ON public.timeline_items;

-- storage: only admins may upload to gallery-optimized, bound to the uploader
DROP POLICY IF EXISTS "Authenticated users can upload optimized images" ON storage.objects;
CREATE POLICY "Admins can upload optimized images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'gallery-optimized'
  AND owner_id = (SELECT auth.uid()::text)
  AND public.is_admin()
);