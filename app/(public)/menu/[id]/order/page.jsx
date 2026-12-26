import MenuOrder from "@/components/menu/menu-order"
import { getMenuDetails } from "@/lib/menu-details"

export default async function MenuOrderPage({ params }) {
  const { id } = await params
  const { item, user } = await getMenuDetails(id, true)
  return <MenuOrder item={item} customerName={user.name} />
}
