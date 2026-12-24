"use client"

import { useState } from "react"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { formatMenuPrice } from "@/lib/utils"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import DashboardAction from "./dashboard-action"
import {
  cardClass,
  DashboardTitle,
  DataMessage,
  formatDate,
  inputClass,
  Photo,
  selectClass,
  StatusBadge,
  useDashboardData,
} from "./dashboard-data"

export function ManageUsers() {
  const { data, error, refresh } = useDashboardData("admin/users")
  const [search, setSearch] = useState("")
  const [role, setRole] = useState("")
  const users = data?.filter(
    (user) =>
      `${user.name} ${user.email}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (!role || user.role === role)
  )

  return (
    <>
      <DashboardTitle
        title="Manage Users"
        description="Find and review registered PizzaHub accounts."
      />
      <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
        <Input
          aria-label="Search users"
          placeholder="Search by name or email"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className={inputClass}
        />
        <select
          aria-label="Filter by role"
          value={role}
          onChange={(event) => setRole(event.target.value)}
          className={selectClass}
        >
          <option value="">All roles</option>
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      {error || !data ? <DataMessage error={error} refresh={refresh} /> : null}
      {users?.length === 0 && (
        <DataMessage>No users match these filters.</DataMessage>
      )}
      {users?.map((user) => (
        <Card key={user._id} className={cardClass}>
          <details>
            <summary className="cursor-pointer font-semibold">
              {user.name}{" "}
              <span className="ml-2 text-sm font-normal text-[#75645c]">
                {user.email}
              </span>
            </summary>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-[#75645c]">
              <Photo src={user.image} alt="" className="size-10 rounded-full" />
              <span className="capitalize">Role: {user.role || "Unknown"}</span>
              <span>Joined: {formatDate(user.createdAt)}</span>
              {user.businessName && (
                <span>Restaurant: {user.businessName}</span>
              )}
              {user.isBlocked && <StatusBadge status="blocked" />}
            </div>
          </details>
          {["customer", "vendor"].includes(user.role) && (
            <DashboardAction
              path={`admin/users/${user._id}/block`}
              body={{ isBlocked: !user.isBlocked }}
              refresh={refresh}
              confirm
            >
              {user.isBlocked ? "Unblock" : "Block"}
            </DashboardAction>
          )}
        </Card>
      ))}
    </>
  )
}

export function ManageMenuItems() {
  const { data, error, refresh } = useDashboardData("admin/items")
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("")
  const items = data?.filter(
    (item) =>
      `${item.itemName} ${item.vendorName} ${item.category}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (!status || item.status === status)
  )

  return (
    <>
      <DashboardTitle
        title="Manage Menu Items"
        description="Review submissions and manage published items."
      />
      <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
        <Input
          aria-label="Search menu items"
          placeholder="Search items or vendors"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className={inputClass}
        />
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className={selectClass}
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      {error || !data ? <DataMessage error={error} refresh={refresh} /> : null}
      {items?.length === 0 && (
        <DataMessage>No items match these filters.</DataMessage>
      )}
      {items?.map((item) => (
        <Card key={item._id} className={cardClass}>
          <div className="flex flex-wrap items-center gap-3">
            <Photo src={item.images?.[0]} alt={item.itemName} />
            <div className="min-w-0 flex-1">
              <h2 className="font-bold">{item.itemName}</h2>
              <p className="text-sm text-[#75645c]">
                {item.vendorName} · {item.category} ·{" "}
                {formatMenuPrice(item.price)}
              </p>
            </div>
            <StatusBadge status={item.status} />
          </div>
          <details className="text-sm text-[#75645c]">
            <summary className="cursor-pointer font-semibold text-[#261c18]">
              Review item details
            </summary>
            <p className="mt-2">{item.description}</p>
            <p>
              {item.location} · Submitted {formatDate(item.createdAt)}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.images?.map((url) => (
                <Photo
                  key={url}
                  src={url}
                  alt={item.itemName}
                  className="h-28 w-40 rounded-lg"
                />
              ))}
            </div>
          </details>
          <div className="flex flex-wrap gap-2">
            {item.status !== "approved" && (
              <DashboardAction
                path={`admin/items/${item._id}`}
                body={{ status: "approved" }}
                refresh={refresh}
              >
                Approve
              </DashboardAction>
            )}
            {item.status !== "rejected" && (
              <DashboardAction
                path={`admin/items/${item._id}`}
                body={{ status: "rejected" }}
                refresh={refresh}
                confirm
              >
                Reject
              </DashboardAction>
            )}
            {item.status === "approved" && (
              <DashboardAction
                path={`admin/items/${item._id}`}
                body={{ status: "inactive" }}
                refresh={refresh}
              >
                Unpublish
              </DashboardAction>
            )}
            <DashboardAction
              path={`admin/items/${item._id}`}
              method="DELETE"
              refresh={refresh}
              confirm
            >
              Delete
            </DashboardAction>
          </div>
        </Card>
      ))}
    </>
  )
}

export function Transactions() {
  const { data, error, refresh } = useDashboardData("admin/transactions")
  const columns = ["Vendor", "Plan", "Amount", "Status", "Date"]

  return (
    <>
      <DashboardTitle
        title="Transactions"
        description="View vendor subscription payment records."
      />
      {error || !data ? <DataMessage error={error} refresh={refresh} /> : null}
      {data?.length === 0 && (
        <DataMessage>No subscription transactions yet.</DataMessage>
      )}
      {!!data?.length && (
        <Card className={cardClass}>
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((column) => (
                  <TableHead className="text-[#75645c]!" key={column}>
                    {column}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((transaction) => (
                <TableRow key={transaction._id}>
                  <TableCell>{transaction.vendorName}</TableCell>
                  <TableCell className="capitalize">
                    {transaction.plan}
                  </TableCell>
                  <TableCell>
                    {transaction.amount == null
                      ? "—"
                      : new Intl.NumberFormat("en", {
                          style: "currency",
                          currency: transaction.currency || "BDT",
                        }).format(transaction.amount / 100)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={transaction.status} />
                  </TableCell>
                  <TableCell>{formatDate(transaction.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </>
  )
}
