# Deploy Saakshi & Harsh Wedding Invitation to Vercel

The RSVP form stores every submission in Neon PostgreSQL and sends a notification to
`prateek01sinha@gmail.com` through Resend. The browser never receives database or email secrets.

## 1. Create the Neon database through Vercel

1. Push this project to a GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**. Import the GitHub repository.
3. In the Vercel project, open **Storage** (or **Integrations**) and choose **Neon**.
4. Create a new Neon project/database and connect it to this Vercel project.
5. Accept the integration's environment-variable setup. It normally adds `DATABASE_URL`.
   The app uses Vercel's short-lived Neon integration token (`getIntegrationToken('neon')`)
   as the database password at connection time, rather than expecting a static password.
6. In the Neon console, open **SQL Editor**.
7. Copy and run the complete SQL from `database/schema.sql` once.

If your integration gives you `POSTGRES_URL` instead of `DATABASE_URL`, the app accepts either variable.

## 2. Set up email notifications with Resend

1. Create/sign in to an account at https://resend.com.
2. Create an API key with permission to send email.
3. In Vercel, open **Project → Settings → Environment Variables**.
4. Add these variables for **Production**, and also Preview/Development if you want notifications there:
   - `RESEND_API_KEY` = your Resend API key
   - `RSVP_NOTIFICATION_EMAIL` = `prateek01sinha@gmail.com`
   - `RESEND_FROM` = `Saakshi & Harsh Wedding <onboarding@resend.dev>` for initial testing
5. Resend's `onboarding@resend.dev` sender is restricted to sending to the email address registered with your Resend account. If that is not `prateek01sinha@gmail.com`, verify a domain you control in Resend, add its DNS records, and set `RESEND_FROM` to an address on that verified domain (for example `Wedding RSVP <rsvp@yourdomain.com>`).

The notification is sent to the address in `RSVP_NOTIFICATION_EMAIL`; replies go to the guest's email address.

## 3. Install and deploy

1. Extract the ZIP and open the `wedding-vercel-neon` folder in a terminal.
2. Run `npm install` once. This refreshes the npm lockfile for the added Vercel integration-token dependency.
3. Push the project folder contents to a GitHub repository.
4. In Vercel's import screen, set **Framework Preset** to **TanStack Start** if it was not detected automatically.
5. Set the **Root Directory** to the folder containing this `package.json` (the project root).
6. Use the default detected build settings. The app uses Nitro for Vercel Functions.
7. Confirm the Neon resource is connected to Production (and Preview/Development if required), and that the Resend environment variables are present.
8. Click **Deploy**. Vercel will install dependencies and build the project.
9. After deployment, submit a test RSVP and check:
   - The form shows the confirmation page.
   - The `wedding_rsvps` table in Neon contains the record.
   - The notification arrives in `prateek01sinha@gmail.com`.

Redeploy after adding or changing Vercel environment variables.

## 4. Local development (optional)

1. Copy `.env.example` to `.env`.
2. Put a regular Neon connection string (with its database password) and your Resend API key in `.env`. Vercel's OIDC integration token is only available inside the connected Vercel deployment.
3. Run:

```bash
npm install
node --env-file=.env ./node_modules/vite/bin/vite.js dev
```

Do not commit `.env`, and never put `DATABASE_URL`, `RESEND_API_KEY`, or other secrets in variables prefixed with `VITE_`.

## Troubleshooting

- **RSVP cannot be saved:** check `DATABASE_URL`/`POSTGRES_URL`, and confirm that `database/schema.sql` was run in Neon.
- **RSVP saves but no email arrives:** check the Vercel Function logs and confirm `RESEND_API_KEY` is valid.
- **Resend rejects the sender:** use `onboarding@resend.dev` only for testing to your own Resend account email, or verify a domain and use an address on it.
- **Environment variable changed:** redeploy the Vercel project.
