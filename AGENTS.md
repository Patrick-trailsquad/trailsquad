# Project Architecture Rules

- Preserve completed destination pages as archival routes and create year-specific pages for returning trips, so prior-trip media and testimonials remain independently accessible.
- Keep training-session "is it over" logic in the shared `src/lib/trainingSessionStatus.ts` helper and reuse it on every page that lists sessions, so past sessions deactivate the same way everywhere instead of being marked by hand.
- Keep Fyri booking prices and checkout destination settings in `src/config/fyri27Booking.ts`; its pricing section uses the existing deposit checkout and shared success modal to preserve payment handling.
- Run unit tests with Vitest using `vitest.config.ts` and `src/test/setup.ts`, so booking rules can be verified without real payments.
