import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-br from-brand-cream via-white to-orange-50"
    >
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-orange/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-brand-red/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-brand-orange/10 px-4 py-1.5 text-sm font-semibold text-brand-orange">
            {BUSINESS.hoursLabel} · {BUSINESS.hours}
          </span>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            {BUSINESS.tagline}
          </h1>

          <p className="max-w-lg text-lg leading-relaxed text-gray-600">
            {BUSINESS.subtitle}. Nikmati ayam goreng rempah, sambal bakar, dan
            berbagai menu favorit dengan harga terjangkau di Bojongsoang.
          </p>

          <p className="text-sm text-gray-500">{BUSINESS.shortAddress}</p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={BUSINESS.mapsUrl} size="lg" external>
              <MapPinIcon />
              Kunjungi Kami di Google Maps
            </Button>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative flex h-72 w-72 items-center justify-center rounded-full bg-gradient-to-br from-brand-orange to-brand-red shadow-2xl shadow-brand-orange/30 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
            <div className="absolute inset-4 rounded-full border-4 border-white/30" />
            <span className="text-8xl sm:text-9xl" role="img" aria-label="Ayam">
              🍗
            </span>
            <div className="absolute -right-4 top-8 rounded-2xl bg-white px-4 py-2 shadow-lg">
              <span className="text-2xl">🌶️</span>
              <p className="text-xs font-bold text-brand-red">Extra Pedas!</p>
            </div>
            <div className="absolute -left-4 bottom-8 rounded-2xl bg-white px-4 py-2 shadow-lg">
              <p className="text-xs font-bold text-brand-orange">Mulai</p>
              <p className="text-sm font-extrabold text-gray-900">Rp 15.000</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MapPinIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}
