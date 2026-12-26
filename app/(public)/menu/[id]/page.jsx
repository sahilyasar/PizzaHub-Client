import MenuItemDetails from "@/components/menu/menu-item-details"
import { getMenuDetails } from "@/lib/menu-details"

export default async function MenuItemPage({ params }) {
  const { id } = await params
  const { item, user } = await getMenuDetails(id)
  return <MenuItemDetails item={item} canOrder={user.role === "customer"} />
}
