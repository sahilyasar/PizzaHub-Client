import { notFound } from "next/navigation"

import {
  ManageMenuItems,
  ManageUsers,
  Transactions,
} from "@/components/dashboard/admin-pages"
import CustomerFavorites from "@/components/dashboard/customer-favorites"
import { DashboardOrders } from "@/components/dashboard/dashboard-orders"
import ProfileSettings from "@/components/dashboard/profile-settings"
import Subscription from "@/components/dashboard/subscription"
import { MenuItemForm, VendorMenu } from "@/components/dashboard/vendor-menu"
import { requireDashboardUser } from "@/lib/dashboard-session"

const pages = {
  customer: {
    orders: DashboardOrders,
    favorites: CustomerFavorites,
    profile: ProfileSettings,
  },
  vendor: {
    items: VendorMenu,
    "add-item": MenuItemForm,
    orders: DashboardOrders,
    subscription: Subscription,
    profile: ProfileSettings,
  },
  admin: {
    users: ManageUsers,
    items: ManageMenuItems,
    transactions: Transactions,
    profile: ProfileSettings,
  },
}

export default async function DashboardSection({ params }) {
  const { role, section } = await params
  if (!Object.hasOwn(pages, role) || !Object.hasOwn(pages[role], section))
    notFound()
  await requireDashboardUser(role)
  const Page = pages[role][section]
  return <Page vendor={role === "vendor"} />
}
