import type { MenuItem } from "@/lib/menu-data";

export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-orange/10">
      <div className="flex h-36 items-center justify-center bg-gradient-to-br from-brand-orange/10 via-brand-cream to-brand-red/10 text-5xl transition-transform duration-300 group-hover:scale-105">
        {item.emoji}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="w-fit rounded-full bg-brand-orange/10 px-3 py-1 text-xs font-medium text-brand-orange">
          {item.category}
        </span>
        <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-gray-600">
          {item.description}
        </p>
        <p className="text-lg font-bold text-brand-red">{item.price}</p>
      </div>
    </article>
  );
}
