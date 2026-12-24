import { notFound } from "next/navigation"

import { EditMenuItem } from "@/components/dashboard/vendor-menu"
import { requireDashboardUser } from "@/lib/dashboard-session"

export default async function EditItemPage({ params }) {
  await requireDashboardUser("vendor")
  const { id } = await params
  if (!/^[a-f0-9]{24}$/i.test(id)) notFound()
  return <EditMenuItem itemId={id} />
}
