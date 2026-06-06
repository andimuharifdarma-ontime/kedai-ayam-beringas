import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";

export function LocationSection() {
  const mapEmbedUrl = `https://maps.google.com/maps?q=${BUSINESS.coordinates.lat},${BUSINESS.coordinates.lng}&z=17&output=embed`;

  return (
    <section id="lokasi" className="bg-brand-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Lokasi & Peta
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Kunjungi kami langsung di Bojongsoang, Bandung
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-orange-100 shadow-lg">
            <iframe
              title="Peta Kedai Ayam Beringas"
              src={mapEmbedUrl}
              className="h-80 w-full lg:h-full lg:min-h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="flex flex-col justify-center gap-6">
            <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Alamat</h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                {BUSINESS.address}
              </p>
            </div>

            <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Jam Operasional</h3>
              <p className="mt-2 text-gray-600">
                {BUSINESS.hoursLabel}: {BUSINESS.hours}
              </p>
            </div>

            <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Akses & Parkir</h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                Terletak di pinggir Jl. Raya Bojongsoang, mudah dijangkau dengan
                kendaraan pribadi maupun ojek online. Area parkir tersedia di
                sekitar kedai.
              </p>
            </div>

            <Button href={BUSINESS.mapsUrl} size="lg" external className="w-fit">
              <MapPinIcon />
              Buka di Google Maps
            </Button>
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
