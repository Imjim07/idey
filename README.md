# Idey

Phase 0: the landing page and pilot waitlist. Read `SPEC.md` and `DESIGN.md` before changing anything.

## Run it

```
npm install
npm run dev
```

Without Supabase settings, local sign-ups and page views are saved in `.data/`. In production the form shows an error instead, so no sign-up is lost silently.

## Go live

1. Create a Supabase project and run `supabase/schema.sql` in its SQL editor.
2. Verify a sending domain in Resend.
3. Set the variables in `.env.example` on the host, then deploy. Rebuild after changing the site URL or contact details.
4. Submit a test sign-up. Check the `waitlist` table and the alert email, then delete the test row.

## See the results

- Sign-ups: the `waitlist` table in Supabase, which exports to CSV.
- Views, sign-ups and conversion by day: the `daily_conversion` view.
- To see which shared link people opened, add `?ref=` to it, for example `/?ref=estate-exco`. It shows in the `source` column of `page_views`.

Page views count visits, not unique people, because nothing is stored on the visitor's device.
