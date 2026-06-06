import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-orange-100 bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="text-xl font-bold text-white">{BUSINESS.name}</h3>
            <p className="mt-3 text-sm leading-relaxed">
              Ayam geprek & sambal bakar khas Bojongsoang, Bandung. Rasa pedas
              yang bikin ketagihan!
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white">Informasi</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>{BUSINESS.address}</li>
              <li>
                {BUSINESS.hoursLabel}: {BUSINESS.hours}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">Kunjungi Kami</h4>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button href={BUSINESS.mapsUrl} size="sm" external>
                Google Maps
              </Button>
              <Button
                href={BUSINESS.gofoodUrl}
                size="sm"
                variant="outline"
                external
                className="border-gray-600 text-gray-200 hover:bg-gray-700 hover:text-white"
              >
                Pesan via GoFood
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          © {year} {BUSINESS.name}. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
}
