# FindHerNow — Supabase-connected starter

A Next.js starter for an adults-only dating/profile discovery platform serving major US cities.

## Included
- Responsive homepage and US city selector
- $5 post / $2 boost pricing presentation
- Supabase browser client using the Supabase Project URL and Publishable key
- Email/password sign-up and login forms
- Member dashboard that reads the signed-in user's advertisements
- SQL helper to create a profile row automatically after Auth sign-up

## Important: this project is not production-ready
The signup checkbox is only a self-attestation, not reliable age or identity verification. Complete an age-assurance and identity review process before allowing public profiles. Moderation, reporting, blocking, payment checkout/webhooks, photo approval, admin tools and secure ranking updates still need implementation and testing. Do not accept real payments or publish real member photos until those systems are complete.

The platform is intended for lawful adult dating and consensual connections. It must not be used to advertise or arrange paid sexual services, prostitution, trafficking, coercion or exploitation.

## Supabase setup for the database created in the guided setup
The guided setup created these tables: `profiles`, `advertisements`, `boosts`, and `payments`. This starter is aligned to those table names and columns. Do not run `supabase/schema_for_new_project_only.sql` over your already-created project; it describes a different initial schema for a brand-new database.

1. In Supabase SQL Editor, run `supabase/next_steps.sql` once. This adds an Auth trigger to create profile rows and the profile/owner read policies needed by this starter.
2. Copy `.env.example` to `.env.local` for local development.
3. Set `NEXT_PUBLIC_SUPABASE_URL` to the Project URL / API URL shown in Supabase.
4. Set `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the browser-safe Publishable key (`sb_publishable_...`). Never use the secret or service-role key in browser code or any `NEXT_PUBLIC_` variable.
5. Install dependencies with `npm install`, then run `npm run dev`.
6. For deployment, import the project into Vercel and add the same two `NEXT_PUBLIC_` environment variables in the Vercel project settings before redeploying.

## Not yet implemented
- Advertisement submission and editing UI
- Secure photo upload and moderation
- Payment checkout and signed webhook verification
- Boost purchase and ranking changes
- Messaging, blocking, reporting and admin moderation
- Production age/identity assurance and legal review

Payment status, ad activation, photo approval, boost ordering and admin actions must be performed by trusted server-side functions/webhooks, never by the browser. Never expose the Supabase service-role key.
