# PizzaHub Client

PizzaHub's frontend uses JavaScript, the Next.js App Router, Tailwind CSS, and shadcn/ui.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). React components use `.jsx`, and regular JavaScript files use `.js`.

## Vendor Premium checkout

The Subscription page uses the protected Express checkout route. Premium is a one-time payment for a fixed access period (30 days by default). Set `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID` (a one-time Stripe price), and `STRIPE_WEBHOOK_SECRET` in **PizzaHub-Server**. See the [server setup](https://github.com/sahilyasar/PizzaHub-Server#stripe-premium) for the webhook events and access period configuration.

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
