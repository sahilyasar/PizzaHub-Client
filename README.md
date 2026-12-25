# PizzaHub Client

PizzaHub's frontend uses JavaScript, the Next.js App Router, Tailwind CSS, and shadcn/ui.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). React components use `.jsx`, and regular JavaScript files use `.js`.

## Vendor Premium checkout

The Subscription page uses the protected Express checkout route. HTML forms can also `POST` to `/api/checkout_sessions` for a redirect to Stripe Checkout. Set `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID` (a recurring Stripe price), and `STRIPE_WEBHOOK_SECRET` in **PizzaHub-Server**. See the [server setup](https://github.com/sahilyasar/PizzaHub-Server#stripe-premium) for the webhook events. The browser does not need a Stripe publishable key for hosted Checkout.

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
