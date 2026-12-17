import MenuItemCard from "@/components/MenuItemCard";
import { getMenu } from "@/lib/service";

export default async function Home() {

  const menu = await getMenu();


  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Sides Only</h1>
      <ul className="space-y-2">
        {
          menu.map((item) => (
            <li key={item.idMeal}>
              <MenuItemCard item={item} />
            </li>
          ))
        }
      </ul>
    </main>
  );
}
