# GROUP-MANAGEMENT-WEB

QR-based hidden group discovery platform built with Next.js, TypeScript, and Tailwind CSS.

## What it does

Administrators create events, define hidden groups, and generate a shared QR code for each group.
Participants scan the QR, enter their name and phone number, and then receive the clue for that group.

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

If you want the QR code to open on another phone during local testing, keep .env.local set to your computer's LAN address, for example:

```env
NEXT_PUBLIC_APP_URL=http://192.168.56.1:3000
```

## Free Hosting

The easiest free host for this Next.js app is Vercel.

See [DEPLOYMENT.md](DEPLOYMENT.md) for the full hosting checklist and QR URL behavior.

### Deploy steps

1. Push the project to GitHub.
2. Go to Vercel and import the repository.
3. Keep the default Next.js settings.
4. Deploy.

### QR behavior after deployment

The admin page builds the QR from the current request host in production, so the QR will point to your deployed domain instead of localhost.

## Validation

```bash
npm run lint
npm run build
```