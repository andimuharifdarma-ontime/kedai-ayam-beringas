import { MenuCard } from "@/components/ui/MenuCard";
import { MENU_ITEMS } from "@/lib/menu-data";

export function MenuSection() {
  return (
    <section id="menu" className="bg-brand-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Menu Unggulan
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Pilihan menu favorit dengan harga ramah di kantong
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MENU_ITEMS.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
