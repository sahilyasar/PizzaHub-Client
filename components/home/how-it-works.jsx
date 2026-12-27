const steps = [
  {
    title: "Choose a pizza",
    mobileTitle: "Choose your pizza",
    description: "Browse categories and compare menu items.",
  },
  {
    title: "Place your order",
    mobileTitle: "Set a delivery date",
    description: "Pick your delivery date and address.",
  },
  {
    title: "Track your order",
    description: "See when your order is accepted.",
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="lg:rounded-[18px] lg:bg-[#f9e9da] lg:p-6"
      aria-labelledby="steps-title"
    >
      <h2
        id="steps-title"
        className="text-[30px] leading-tight font-bold tracking-tight lg:text-[32px]"
      >
        <span className="lg:hidden">How it works</span>
        <span className="hidden lg:inline">How to order</span>
      </h2>
      <p className="mt-2 text-sm text-[#75645c] md:text-base">
        <span className="md:hidden">
          Choose a pizza, request delivery and check your order status.
        </span>
        <span className="hidden md:inline lg:hidden">
          Choose a pizza → request delivery → track your order.
        </span>
        <span className="hidden lg:inline">Three simple steps.</span>
      </p>
      <ol className="mt-5 grid gap-5 md:hidden lg:grid lg:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="flex items-center gap-2.5 rounded-lg bg-[#f9e9da] px-3 py-2.5 lg:block lg:bg-transparent lg:p-0"
          >
            <span
              className="text-xl font-bold text-[#c63c23] lg:text-[26px]"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <h3 className="font-medium lg:mt-1 lg:text-xl lg:font-bold">
              <span className="lg:hidden">
                {step.mobileTitle || step.title}
              </span>
              <span className="hidden lg:inline">{step.title}</span>
            </h3>
            <p className="mt-1 hidden text-sm text-[#75645c] lg:block">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
