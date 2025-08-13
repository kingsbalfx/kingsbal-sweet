# KING_S_BALFX - Next (Upgraded)

This package is an upgraded Next.js project with monetization features and an admin command center.

## Included features
- Next.js pages: Home, Free, Premium, Admin, VIP
- Paystack integration for one-time payments and recurring subscriptions (server code present)
- Mailchimp newsletter integration (placeholder; add keys in Admin or .env)
- Referral tracking via `?ref=...`
- Admin command center at `/admin` (password protected)
- Local data storage in `data/` (admin settings & subscribers) — DB-ready for later

## Setup (local)
1. `npm install`
2. Copy `.env.example` to `.env.local` and add keys:
```
ADMIN_PASSWORD=your_admin_password
PAYSTACK_SECRET_KEY=your_paystack_key
MAILCHIMP_API_KEY=your_mailchimp_api_key
MAILCHIMP_LIST_ID=your_mailchimp_list_id
```
3. `npm run dev` (development) or `npm run build` then `npm start` (production)

## Admin
- Open `/admin`
- Default admin password is `changeme` (change it immediately via the admin command: `update admin password to YOUR_PASS`)
- Admin commands (examples):
  - `update mailchimp key to <KEY>`
  - `update mailchimp list to <LIST_ID>`
  - `send email to all "Subject" "Message body..."`
  - `create paystack plan <name> <amount>`

## Deployment to Vercel
- Add environment variables on Vercel (Project Settings -> Environment Variables)
  - `ADMIN_PASSWORD`, `PAYSTACK_SECRET_KEY`, `MAILCHIMP_API_KEY`, `MAILCHIMP_LIST_ID`
- Deploy as a Next.js project. Vercel will run `npm run build` automatically.