# PizzaHub — Pizza Ordering & Delivery

PizzaHub connects customers with local pizza restaurants. Customers discover approved menu items and request scheduled deliveries; vendors manage their menus and respond to orders; admins moderate listings and manage accounts.

| Link              | URL                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------- |
| Live website      | [pizzahub-client-theta-gules.vercel.app](https://pizzahub-client-theta-gules.vercel.app) |
| Live API          | [pizzahub-server-pied.vercel.app](https://pizzahub-server-pied.vercel.app/)              |
| Client repository | [sahilyasar/PizzaHub-Client](https://github.com/sahilyasar/PizzaHub-Client)              |
| Server repository | [sahilyasar/PizzaHub-Server](https://github.com/sahilyasar/PizzaHub-Server)              |

## Important features

- **Customer:** Browse approved items by category, view item details, save favorites, schedule a delivery, track order status, and cancel pending requests.
- **Vendor:** Submit and edit menu items, upload an image, manage availability, and accept or reject incoming orders. Premium unlocks unlimited active items, a vendor badge, and priority placement in the featured menu.
- **Admin:** Search and filter users and menu submissions, block or unblock accounts, approve or reject listings, and view read-only payment records.
- **Accounts:** Email/password sign-in, optional Google sign-in for customers, role-specific dashboards, and profile settings.

## Technology stack and npm packages

| Area                 | Stack and packages                                                                                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend             | JavaScript, Next.js App Router (`next`), React (`react`, `react-dom`), Tailwind CSS (`tailwindcss`, `@tailwindcss/postcss`), `shadcn`, `@base-ui/react`, and `lucide-react` |
| Styling utilities    | `cn`, `class-variance-authority`, `motion`, `tw-animate-css`, and `next-themes`                                                                                             |
| Backend and database | Node.js 24, `express`, MongoDB (`mongodb`), `cors`, and `dotenv`                                                                                                            |
| Authentication       | `better-auth`, `@better-auth/mongo-adapter`, and `jose`                                                                                                                     |
| Payments and uploads | `stripe` for hosted Premium Checkout; ImgBB via its HTTP API                                                                                                                |
| Development          | `eslint`, `eslint-config-next`, `prettier`, and `prettier-plugin-tailwindcss`; both apps are deployed on Vercel                                                             |

## Installation

Install Node.js 24 and use a MongoDB replica set or Atlas cluster. Both apps must connect to the same `PizzaHub` database.

```bash
git clone https://github.com/sahilyasar/PizzaHub-Client.git
git clone https://github.com/sahilyasar/PizzaHub-Server.git
npm --prefix PizzaHub-Client ci
npm --prefix PizzaHub-Server ci
```

Create `PizzaHub-Client/.env.local` and `PizzaHub-Server/.env` using the variable names below. Keep real credentials out of Git.

## Environment variables

### Client — `PizzaHub-Client/.env.local`

| Variable                                                                                      | Purpose                                                |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `MONGODB_URI`                                                                                 | MongoDB connection string for Better Auth              |
| `BETTER_AUTH_URL`                                                                             | Frontend origin; locally `http://localhost:3000`       |
| `BETTER_AUTH_SECRET`                                                                          | Private, randomly generated authentication secret      |
| `PIZZAHUB_SERVER_URL`                                                                         | Express origin; locally `http://localhost:8000`        |
| `IMGBB_API_KEY`                                                                               | Server-side ImgBB key for menu and profile photos      |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`                                                    | Optional Google OAuth credentials for customer sign-in |
| `PIZZAHUB_CONTACT_EMAIL`, `PIZZAHUB_INSTAGRAM_URL`, `PIZZAHUB_FACEBOOK_URL`, `PIZZAHUB_X_URL` | Optional footer contact and social links               |

### API — `PizzaHub-Server/.env`

| Variable                | Purpose                                                                        |
| ----------------------- | ------------------------------------------------------------------------------ |
| `MONGODB_URI`           | Connection string for the shared MongoDB database                              |
| `BETTER_AUTH_URL`       | The same frontend origin configured on the client                              |
| `PORT`                  | Optional local API port; defaults to `8000`                                    |
| `STRIPE_SECRET_KEY`     | Backend Stripe API key                                                         |
| `STRIPE_PRICE_ID`       | One-time Premium Price ID from the same Stripe account and mode as the API key |
| `STRIPE_WEBHOOK_SECRET` | Signing secret for the local listener or deployed Stripe endpoint              |
| `PREMIUM_ACCESS_DAYS`   | Optional Premium duration; defaults to `30` days                               |

## Local running instructions

1. In `PizzaHub-Server`, run `npm run dev` to start Express on port `8000`.
2. In a separate terminal, run `npm run dev` in `PizzaHub-Client`.
3. Open [http://localhost:3000](http://localhost:3000). Verify the API at [http://localhost:8000](http://localhost:8000).

For local Stripe test payments, install and sign in to the Stripe CLI, then run:

```bash
stripe listen --events checkout.session.completed,checkout.session.async_payment_succeeded --forward-to http://localhost:8000/api/stripe/webhook
```

Set the printed signing secret as `STRIPE_WEBHOOK_SECRET` in the server `.env`, restart Express, and keep the listener running while testing Checkout. For local Google sign-in, register `http://localhost:3000/api/auth/callback/google` in the OAuth client.

## Challenge implementation details

- **Role and ownership checks:** The browser calls the Next.js dashboard API. The server verifies the Better Auth session and forwards a short-lived JWT to Express. Express validates it and checks the saved role, block status, and resource ownership before making changes.
- **Menu moderation and search:** New and edited items go to admin review before becoming public. The public menu API supports name, category, and location filtering, plus price and newest sorting. Featured results prioritize Premium vendors.
- **Scheduled orders:** Orders start as pending and are visible to the customer and the item's vendor. Only that vendor can accept or reject the request; the customer can cancel while it is pending. MongoDB transactions prevent duplicate active requests for the same item and delivery date.
- **Free and Premium plans:** Free vendors can have up to three active items. Premium is a one-time Stripe Checkout payment with no automatic renewal. Express grants access once per paid Checkout session, only after verifying Stripe's signed webhook. The return page checks the recorded status and can show payment as pending until the webhook arrives.
- **Image uploads:** An authenticated Next.js route uploads images to ImgBB with a server-only key. The app stores the returned URL with the item or profile.

## Deployment and validation

Use Node.js 24. Run `npm run lint` and `npm run build` in the client and `npm test` in the server to check JavaScript syntax. The client build needs network access to download DM Sans.

For Vercel, set `BETTER_AUTH_URL` to the live website origin in **both** projects and `PIZZAHUB_SERVER_URL` to the live API origin in the **client** project. Register Stripe's webhook at `https://pizzahub-server-pied.vercel.app/api/stripe/webhook` with the same two events as above; use that endpoint's signing secret on the deployed backend. If using Google sign-in, register `https://pizzahub-client-theta-gules.vercel.app/api/auth/callback/google`.

## Project structure

- `app/(public)`: home, authentication, menu and payment pages with shared navigation.
- `app/dashboard`: protected customer, vendor and admin pages.
- `app/api`: authentication handlers and server-side API proxies.
- `components`: feature components and shared UI primitives.
- `lib`: authentication, session checks, API access and shared utilities.
- `public/pizza`: local menu and hero images.

To add a shadcn component, run `npx shadcn@latest add <component>` in the client repository.
