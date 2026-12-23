# PizzaHub Client

PizzaHub's frontend uses JavaScript, the Next.js App Router, Tailwind CSS, and shadcn/ui.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). React components use `.jsx`, and regular JavaScript files use `.js`.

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
