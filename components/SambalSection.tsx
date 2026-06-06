import { SAMBAL_VARIANTS } from "@/lib/constants";

export function SambalSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Varian Sambal Khas
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Pilih level pedas favoritmu — setiap sambal punya karakter unik
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAMBAL_VARIANTS.map((sambal) => (
            <div
              key={sambal.name}
              className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50 p-6 transition-all hover:border-brand-orange/30 hover:shadow-lg"
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: 4 }).map((_, i) => (
                  <span
                    key={i}
                    className={`text-lg ${i < sambal.heat ? "opacity-100" : "opacity-20"}`}
                    role="img"
                    aria-hidden="true"
                  >
                    🌶️
                  </span>
                ))}
              </div>
              <h3 className="mt-3 text-lg font-bold text-gray-900">
                {sambal.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {sambal.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
