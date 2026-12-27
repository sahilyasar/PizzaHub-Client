"use client"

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
import {
  DataMessage,
  formatDate,
  StatusBadge,
  useDashboardData,
} from "./dashboard-data"

const overviewContent = {
  customer: {
    stats: [
      ["Total orders", "All time"],
      ["Pending", "Awaiting restaurant response"],
      ["Accepted", "Confirmed requests"],
      ["Rejected", "Not accepted"],
    ],
    chart: "Your ordering activity",
    summary: "Pending order",
    summaryMessage: "No pending orders.",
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

const weekday = new Intl.DateTimeFormat("en", {
  weekday: "short",
  timeZone: "UTC",
})

function ActivityCard({ title, activity = [], startDate }) {
  const days = startDate
    ? Array.from({ length: 7 }, (_, index) => {
        const day = new Date(startDate)
        day.setUTCDate(day.getUTCDate() + index)
        const date = day.toISOString().slice(0, 10)
        return { date, label: weekday.format(day), count: activity[date] ?? 0 }
      })
    : activity
  const max = Math.max(1, ...days.map((day) => day.count))
  return (
    <Card className={cardClass}>
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="text-sm text-[#75645c]">Last 7 days</p>
      <div className="mt-3 grid h-36 grid-cols-7 gap-2">
        {days.map((day, index) => (
          <div
            className="flex min-w-0 flex-col justify-end text-center text-xs text-[#75645c]"
            key={day.date ?? day.label}
            aria-label={`${day.label}: ${day.count}`}
          >
            <span
              className={`mx-auto w-full rounded-t-sm ${index === 6 ? "bg-[#c63c23]" : "bg-[#f9e9da]"}`}
              style={{ height: `${Math.max(2, (day.count / max) * 80)}%` }}
              aria-hidden="true"
            />
            <span className="mt-1 truncate">{day.label}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default function DashboardOverview({ role, name }) {
  const content = overviewContent[role]
  const { data, error, refresh } = useDashboardData("overview")

  function recentCells(row) {
    if (role === "admin")
      return [row.itemName, row.vendorName, formatDate(row.createdAt)]
    return [
      role === "customer" ? (
        <Link
          className="underline"
          href={`/dashboard/customer/orders/${row._id}`}
        >
          #{String(row._id).slice(-6)}
        </Link>
      ) : (
        row.customerName
      ),
      row.itemName,
      formatDate(row.deliveryDate),
    ]
  }

  return (
    <>
      <section aria-labelledby="overview-title">
        <h1 id="overview-title" className="text-3xl font-bold tracking-tight">
          Overview
        </h1>
        <p className="mt-1 text-sm text-[#75645c]">
          {role === "admin"
            ? "Monitor and manage the PizzaHub platform."
            : `Welcome back, ${name}.`}
        </p>

        <div
          className={`mt-6 grid grid-cols-2 gap-3 sm:gap-4 ${role === "admin" ? "md:grid-cols-3" : "md:grid-cols-4"}`}
        >
          {content.stats.map(([label, description], index) => (
            <Card key={label} className={`${cardClass} p-4!`}>
              <h2 className="text-sm text-[#75645c]">{label}</h2>
              <p className="text-3xl font-bold">{data?.stats[index] ?? "—"}</p>
              <p className="text-xs text-[#75645c]">{description}</p>
            </Card>
          ))}
        </div>
      </section>

      {error || !data ? (
        <DataMessage error={error} refresh={refresh} />
      ) : (
        <>
          <div
            className={`grid gap-5 xl:items-center ${content.secondChart ? "xl:grid-cols-2" : "xl:grid-cols-[3fr_2fr]"}`}
          >
            <ActivityCard
              title={content.chart}
              activity={data.activity}
              startDate={data.activityStart}
            />
            {content.secondChart ? (
              <ActivityCard
                title={content.secondChart}
                activity={data.secondActivity}
                startDate={data.activityStart}
              />
            ) : (
              <Card className={cardClass}>
                <Badge className="bg-[#f9e9da]! text-[#af301b]!">
                  {content.summary}
                </Badge>
                {role === "vendor" ? (
                  <>
                    <p className="font-bold">
                      <span className="capitalize">{data.plan}</span> plan ·{" "}
                      {data.stats[1]} active items
                    </p>
                    <Link
                      className="text-sm font-semibold text-[#a52d20] underline"
                      href="/dashboard/vendor/subscription"
                    >
                      Manage subscription
                    </Link>
                  </>
                ) : data.pending ? (
                  <>
                    <p className="font-bold">{data.pending.itemName}</p>
                    <Link
                      className="text-sm font-semibold text-[#a52d20] underline"
                      href={`/dashboard/customer/orders/${data.pending._id}`}
                    >
                      View order details
                    </Link>
                  </>
                ) : (
                  <p className="text-sm text-[#75645c]">
                    {content.summaryMessage}
                  </p>
                )}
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
                  {data.recent.length ? (
                    data.recent.map((row) => (
                      <TableRow key={row._id}>
                        {recentCells(row).map((value, index) => (
                          <TableCell
                            key={content.columns[index]}
                            className="px-4 py-3"
                          >
                            {value || "—"}
                          </TableCell>
                        ))}
                        <TableCell className="px-4">
                          <StatusBadge status={row.status} />
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={content.columns.length}
                        className="px-4 py-6 text-center whitespace-normal text-[#75645c]"
                      >
                        No records available yet.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </section>
        </>
      )}
    </>
  )
}

import Link from "next/link"
