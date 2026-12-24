"use client"

import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

import DashboardAction from "./dashboard-action"
import {
  cardClass,
  DashboardTitle,
  DataMessage,
  formatDate,
  outlineClass,
  Photo,
  StatusBadge,
  useDashboardData,
} from "./dashboard-data"

function OrderDetails({ order, vendor }) {
  return (
    <div className="grid gap-2 text-sm text-[#75645c]">
      <p>
        <strong className="text-[#261c18]">
          {vendor ? "Customer:" : "Restaurant:"}
        </strong>{" "}
        {vendor ? order.customerName : order.vendorName}
      </p>
      {vendor && order.customerEmail && <p>{order.customerEmail}</p>}
      <p>
        <strong className="text-[#261c18]">Delivery:</strong>{" "}
        {formatDate(order.deliveryDate)} · {order.deliveryAddress}
      </p>
      <p>
        <strong className="text-[#261c18]">Requested:</strong>{" "}
        {formatDate(order.createdAt)}
      </p>
      {order.message && (
        <p>
          <strong className="text-[#261c18]">Instructions:</strong>{" "}
          {order.message}
        </p>
      )}
    </div>
  )
}

export function DashboardOrders({ vendor = false }) {
  const title = vendor ? "Customer Orders" : "My Orders"
  const { data, error, refresh } = useDashboardData(
    vendor ? "vendor/orders" : "customer/orders"
  )

  return (
    <>
      <DashboardTitle
        title={title}
        description={
          vendor
            ? "Review incoming delivery requests."
            : "Track your pizza orders and manage pending requests."
        }
      />
      {error || !data ? <DataMessage error={error} refresh={refresh} /> : null}
      {data?.length === 0 && <DataMessage>No orders yet.</DataMessage>}
      {data?.map((order) => (
        <Card className={cardClass} key={order._id}>
          <div className="flex flex-wrap items-center gap-3">
            <Photo src={order.image} alt={order.itemName || "Menu item"} />
            <h2 className="flex-1 font-bold">
              {order.itemName || "Menu item"}
            </h2>
            <StatusBadge status={order.status} />
          </div>
          <OrderDetails order={order} vendor={vendor} />
          <div className="flex flex-wrap gap-2">
            {!vendor && (
              <Link
                href={`/dashboard/customer/orders/${order._id}`}
                className={buttonVariants({
                  variant: "outline",
                  className: outlineClass,
                })}
              >
                View details
              </Link>
            )}
            {vendor && order.status === "pending" && (
              <>
                <DashboardAction
                  path={`vendor/orders/${order._id}`}
                  body={{ status: "accepted" }}
                  refresh={refresh}
                >
                  Accept
                </DashboardAction>
                <DashboardAction
                  path={`vendor/orders/${order._id}`}
                  body={{ status: "rejected" }}
                  refresh={refresh}
                  confirm
                >
                  Reject
                </DashboardAction>
              </>
            )}
            {!vendor && order.status === "pending" && (
              <DashboardAction
                path={`customer/orders/${order._id}/cancel`}
                refresh={refresh}
                confirm
              >
                Cancel order
              </DashboardAction>
            )}
          </div>
        </Card>
      ))}
    </>
  )
}

export function CustomerOrder({ orderId }) {
  const {
    data: order,
    error,
    refresh,
  } = useDashboardData(`customer/orders/${orderId}`)

  return (
    <>
      <DashboardTitle
        title="Order Details"
        description="Delivery information and order status."
      />
      <Link
        href="/dashboard/customer/orders"
        className={buttonVariants({
          variant: "outline",
          className: outlineClass,
        })}
      >
        Back to my orders
      </Link>
      {error || !order ? (
        <DataMessage error={error} refresh={refresh} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className={cardClass}>
            <Photo
              src={order.image}
              alt={order.itemName || "Menu item"}
              className="aspect-video h-auto w-full rounded-xl"
            />
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">
                {order.itemName || "Menu item"}
              </h2>
              <StatusBadge status={order.status} />
            </div>
            <OrderDetails order={order} />
            {order.status === "pending" && (
              <DashboardAction
                path={`customer/orders/${order._id}/cancel`}
                refresh={refresh}
                confirm
              >
                Cancel order
              </DashboardAction>
            )}
          </Card>
          <Card className={cardClass}>
            <h2 className="font-bold">Order timeline</h2>
            <ol className="grid gap-3 border-l-2 border-[#eadacc] pl-4 text-sm">
              <li>
                <strong>Request submitted</strong>
                <p>{formatDate(order.createdAt)}</p>
              </li>
              <li>
                <strong className="capitalize">{order.status}</strong>
                <p>
                  {order.status === "pending"
                    ? "Waiting for the restaurant."
                    : formatDate(order.updatedAt)}
                </p>
              </li>
            </ol>
          </Card>
        </div>
      )}
    </>
  )
}
