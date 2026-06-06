# Deployment Guide

This project is ready for free hosting on Vercel.

## Recommended Host

- Vercel: free tier, automatic Next.js support, HTTPS, and easy GitHub deploys.

## Before You Deploy

1. Push the repository to GitHub.
2. Make sure `npm run build` passes locally.
3. Confirm `.env.local` is only used for local testing.

## Local Phone Testing

If you want to test the QR on another phone while running locally, set:

```env
NEXT_PUBLIC_APP_URL=http://YOUR_COMPUTER_LAN_IP:3000
```

Replace `YOUR_COMPUTER_LAN_IP` with the address shown in the Next.js dev server output.

## Vercel Deploy Steps

1. Open Vercel and import the GitHub repository.
2. Keep the default framework settings.
3. Deploy the project.

## QR Link Behavior

- In local development, the admin QR uses `NEXT_PUBLIC_APP_URL` if it exists.
- In production on Vercel, the admin QR uses the deployed request host automatically.
- That means the QR will no longer point to `localhost` after deployment.

## Optional Environment Variable on Vercel

You usually do not need `NEXT_PUBLIC_APP_URL` in production.

If you ever want to force a specific public URL, add it in the Vercel project settings as an environment variable.
