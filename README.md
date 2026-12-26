# PizzaHub Client

PizzaHub's frontend uses JavaScript, the Next.js App Router, Tailwind CSS, and shadcn/ui.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). React components use `.jsx`, and regular JavaScript files use `.js`.

## Deploy

Use a Node.js 24 host that supports Next.js server routes. Run `npm ci` and `npm run build`, then `npm start` if your host requires a start command.

Set these variables on the client host:

| Variable | Production value |
| --- | --- |
| `BETTER_AUTH_URL` | Public HTTPS origin of the Next.js site, with no path |
| `BETTER_AUTH_SECRET` | A strong, private Better Auth secret |
| `PIZZAHUB_SERVER_URL` | Public HTTPS origin of the deployed Express API, without `/api` |
| `MONGODB_URI` | The same MongoDB replica set or Atlas cluster used by Express |
| `IMGBB_API_KEY` | Server-side key for menu and profile image uploads |

For Google sign-in, also set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` and register `https://<client-host>/api/auth/callback/google` in Google Cloud. Configure production values in the hosting dashboard rather than committing `.env`.

## Vendor Premium checkout

The Subscription page uses the protected Express checkout route. Premium is a one-time payment for a fixed access period (30 days by default). Set `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID` (a one-time Stripe price), and `STRIPE_WEBHOOK_SECRET` in **PizzaHub-Server**. Express activates Premium only after a signed Stripe webhook confirms payment. The return page checks that status; vendors who close Checkout can use **Check payment** on the Subscription page.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```jsx
import { Button } from "@/components/ui/button";
```
