import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const overviewContent = {
  customer: {
    stats: [
      ["Total orders", "All time"],
      ["Pending", "Waiting for restaurant"],
      ["Accepted", "Confirmed requests"],
      ["Rejected", "Not accepted"],
    ],
    chart: "Your ordering activity",
    summary: "Pending order",
    summaryMessage: "Your next pending order will appear here.",
    table: "Recent orders",
    columns: ["Order", "Item", "Delivery date", "Status"],
  },
  vendor: {
    stats: [
      ["Total menu items", "All submitted items"],
      ["Active items", "Available to order"],
      ["Pending orders", "Awaiting response"],
      ["Accepted orders", "This month"],
    ],
    chart: "Orders this week",
    summary: "Subscription",
    summaryMessage: "Your current plan and active item limit will appear here.",
    table: "Recent orders",
    columns: ["Customer", "Item", "Delivery date", "Status"],
  },
  admin: {
    stats: [
      ["Registered users", "All accounts"],
      ["Vendors", "Restaurant partners"],
      ["Customers", "Registered customers"],
      ["Menu items", "All submissions"],
      ["Pending items", "Need review"],
      ["Transactions", "Subscription payments"],
    ],
    chart: "Menu items submitted",
    secondChart: "Subscription transactions",
    table: "Items awaiting review",
    columns: ["Item", "Vendor", "Submitted", "Status"],
  },
}

const cardClass =
  "gap-2 rounded-2xl border border-[#eadacc] bg-white p-5 text-[#261c18] ring-0"

function ActivityCard({ title }) {
  return (
    <Card className={cardClass}>
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="text-sm text-[#75645c]">Last 7 days</p>
      <p className="mt-3 grid min-h-36 place-items-center rounded-lg border border-dashed border-[#eadacc] bg-[#fff8ee] px-4 text-center text-sm text-[#75645c]">
        The chart will appear once dashboard data is connected.
      </p>
    </Card>
  )
}

export default function DashboardOverview({ user }) {
  const content = overviewContent[user.role]

  return (
    <>
      <section aria-labelledby="overview-title">
        <h1 id="overview-title" className="text-3xl font-bold tracking-tight">
          Overview
        </h1>
        <p className="mt-1 text-sm text-[#75645c]">
          {user.role === "admin"
            ? "Monitor and manage the PizzaHub platform."
            : `Welcome back, ${user.name}.`}
        </p>

        <div
          className={`mt-6 grid grid-cols-2 gap-3 sm:gap-4 ${user.role === "admin" ? "md:grid-cols-3" : "md:grid-cols-4"}`}
        >
          {content.stats.map(([label, description]) => (
            <Card key={label} className={`${cardClass} p-4!`}>
              <h2 className="text-sm text-[#75645c]">{label}</h2>
              <p className="text-3xl font-bold" aria-label="Data unavailable">
                —
              </p>
              <p className="text-xs text-[#75645c]">{description}</p>
            </Card>
          ))}
        </div>
      </section>

      <div
        className={`grid gap-5 xl:items-center ${content.secondChart ? "xl:grid-cols-2" : "xl:grid-cols-[3fr_2fr]"}`}
      >
        <ActivityCard title={content.chart} />
        {content.secondChart ? (
          <ActivityCard title={content.secondChart} />
        ) : (
          <Card className={cardClass}>
            <Badge className="bg-[#f9e9da]! text-[#af301b]!">
              {content.summary}
            </Badge>
            <p className="text-sm text-[#75645c]">{content.summaryMessage}</p>
          </Card>
        )}
      </div>

      <section aria-labelledby="recent-title">
        <h2 id="recent-title" className="mb-3 text-xl font-bold">
          {content.table}
        </h2>
        <div className="rounded-lg border border-[#eadacc] bg-white">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#f3efeb]">
                {content.columns.map((column) => (
                  <TableHead key={column} className="px-4 text-[#75645c]!">
                    {column}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell
                  colSpan={content.columns.length}
                  className="px-4 py-6 text-center whitespace-normal text-[#75645c]"
                >
                  Dashboard data isn’t connected yet.
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>
    </>
  )
}
