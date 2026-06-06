import { BUSINESS, HIGHLIGHTS } from "@/lib/constants";

export function About() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Tentang {BUSINESS.name}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            {BUSINESS.name} adalah tempat makan favorit warga Bojongsoang yang
            menyajikan ayam geprek, sambal bakar, dan berbagai menu ayam & bebek
            dengan cita rasa pedas yang khas. Setiap sajian dibuat dengan bumbu
            rempah pilihan dan sambal legendaris yang bikin ketagihan.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Dengan harga terjangkau mulai Rp 15.000, kedai ini cocok untuk
            makan siang, makan malam, atau nongkrong bersama keluarga dan
            teman. Datang langsung ke kedai kami dan rasakan sensasi pedasnya!
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-orange-100 bg-brand-cream p-6 text-center transition-shadow hover:shadow-md"
            >
              <span className="text-4xl" role="img" aria-hidden="true">
                {item.icon}
              </span>
              <h3 className="mt-4 text-lg font-bold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
