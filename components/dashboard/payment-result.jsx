import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function PaymentResult({ success }) {
  return (
    <Card className="mx-auto max-w-lg items-center gap-4 border border-[#eadacc] bg-white p-8 text-center text-[#261c18] ring-0">
      <h1 className="text-3xl font-bold">
        {success ? "Payment submitted" : "Payment cancelled"}
      </h1>
      <p className="text-sm text-[#75645c]">
        {success
          ? "Premium activates after Stripe confirms your payment. Check your subscription for the current status."
          : "Your plan has not changed. You can return to your subscription page at any time."}
      </p>
      <Link
        href="/dashboard/vendor/subscription"
        className={buttonVariants({
          className: "bg-[#c63c23]! text-white! hover:bg-red-800!",
        })}
      >
        Back to Subscription
      </Link>
    </Card>
  )
}
