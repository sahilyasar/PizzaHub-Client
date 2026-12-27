import { Card } from "@/components/ui/card"

const benefits = [
  {
    title: "Local kitchens",
    description: "Support neighborhood restaurants.",
  },
  {
    title: "Approved vendors",
    description: "Browse menus reviewed before publication.",
    mobileDescription: "Browse approved menus.",
  },
  {
    title: "Scheduled delivery",
    description: "Schedule a date and track your request.",
    mobileTitle: "Scheduled delivery",
    mobileDescription: "Choose a date and track your order.",
  },
]

export default function WhyPizzaHub() {
  return (
    <section aria-labelledby="benefits-title">
      <h2
        id="benefits-title"
        className="text-[30px] leading-tight font-bold tracking-tight lg:text-[32px]"
      >
        Why PizzaHub?
      </h2>
      <p className="mt-2 text-sm text-[#75645c] md:text-base">
        <span className="md:hidden">
          Find local pizza and choose a delivery date.
        </span>
        <span className="hidden md:inline lg:hidden">
          Local kitchens, approved menus and scheduled delivery.
        </span>
        <span className="hidden lg:inline">
          Order from local kitchens and manage your delivery requests in one
          place.
        </span>
      </p>
      <div className="mt-5 grid gap-5 md:hidden lg:grid lg:grid-cols-3">
        {benefits.map((benefit, index) => (
          <Card
            key={benefit.title}
            className="gap-1.5 rounded-2xl border border-[#eadacc] bg-white p-4 text-[#261c18] ring-0 lg:gap-2.5 lg:p-6"
          >
            <span
              className="hidden text-[28px] font-bold text-[#c63c23] lg:block"
              aria-hidden="true"
            >
              0{index + 1}
            </span>
            <h3 className="text-lg font-bold lg:text-[22px]">
              <span className="lg:hidden">
                {benefit.mobileTitle || benefit.title}
              </span>
              <span className="hidden lg:inline">{benefit.title}</span>
            </h3>
            <p className="text-[#75645c] lg:text-[15px]">
              <span className="lg:hidden">
                {benefit.mobileDescription || benefit.description}
              </span>
              <span className="hidden lg:inline">{benefit.description}</span>
            </p>
          </Card>
        ))}
      </div>
    </section>
  )
}
