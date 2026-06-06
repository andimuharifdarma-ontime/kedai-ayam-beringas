export const BUSINESS = {
  name: "Kedai Ayam Beringas",
  tagline: "Rasa Pedas yang Bikin Ketagihan",
  subtitle: "Ayam geprek & sambal bakar khas Bojongsoang, Bandung",
  address:
    "Jl. Raya Bojongsoang No. 207, Lengkong, Kec. Bojongsoang, Kabupaten Bandung, Jawa Barat 40267",
  shortAddress: "Jl. Raya Bojongsoang No. 207, Bojongsoang, Bandung",
  hours: "10:00 – 22:00 WIB",
  hoursLabel: "Buka Setiap Hari",
  coordinates: {
    lat: -6.9745119,
    lng: 107.6356319,
  },
  mapsUrl:
    "https://www.google.com/maps/place/Kedai+Ayam+Beringas/@-6.9745119,107.6356319,17z",
  gofoodUrl: "https://gofood.co.id/bandung/restaurant/kedai-ayam-beringas",
} as const;

export const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Menu", href: "#menu" },
  { label: "Lokasi", href: "#lokasi" },
] as const;

export const HIGHLIGHTS = [
  {
    title: "Sambal Khas",
    description: "4 varian sambal legendaris: Beringas, Gami, Pecak, dan Embe",
    icon: "🌶️",
  },
  {
    title: "Harga Ramah",
    description: "Menu mulai dari Rp 15.000, cocok untuk semua kalangan",
    icon: "💰",
  },
  {
    title: "Lokasi Strategis",
    description: "Berada di Jl. Raya Bojongsoang, mudah dijangkau",
    icon: "📍",
  },
] as const;

export const SAMBAL_VARIANTS = [
  {
    name: "Sambal Beringas",
    description: "Sambal signature dengan rasa pedas yang mantap",
    heat: 3,
  },
  {
    name: "Sambal Gami",
    description: "Pedas segar dengan aroma khas yang unik",
    heat: 2,
  },
  {
    name: "Sambal Pecak",
    description: "Rasa gurih pedas yang cocok untuk semua menu",
    heat: 2,
  },
  {
    name: "Sambal Embe",
    description: "Level pedas ekstra untuk pencinta cabai sejati",
    heat: 4,
  },
] as const;
