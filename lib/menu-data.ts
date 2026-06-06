export type MenuItem = {
  name: string;
  description: string;
  price: string;
  category: string;
  emoji: string;
};

export const MENU_ITEMS: MenuItem[] = [
  {
    name: "Ayam Sambal Bakar",
    description: "Ayam goreng dengan sambal bakar, terong, tempe, dan kol",
    price: "Rp 25.000",
    category: "Sambal Bakar",
    emoji: "🍗",
  },
  {
    name: "Bebek Sambal Bakar",
    description: "Bebek goreng empuk dengan sambal bakar dan lalapan segar",
    price: "Rp 30.000",
    category: "Sambal Bakar",
    emoji: "🦆",
  },
  {
    name: "Paket Ayam Geprek",
    description: "Ayam geprek crispy dengan nasi dan sambal pilihan",
    price: "Rp 25.000 – 35.000",
    category: "Ayam Geprek",
    emoji: "🔥",
  },
  {
    name: "Kulit Crispy Sambal Bakar",
    description: "Kulit ayam extra crispy dengan sambal bakar pedas",
    price: "Rp 23.000",
    category: "Kulit Ayam",
    emoji: "✨",
  },
  {
    name: "Lele Sambal Bakar",
    description: "Lele goreng gurih dengan sambal bakar dan lalapan",
    price: "Rp 20.000",
    category: "Sambal Bakar",
    emoji: "🐟",
  },
  {
    name: "Iga Sapi Sambal Bakar",
    description: "Iga sapi bakar empuk dengan sambal dan lalapan lengkap",
    price: "Rp 45.000",
    category: "Sambal Bakar",
    emoji: "🥩",
  },
  {
    name: "Nasi Kebuli Abah Imam",
    description: "Nasi kebuli aromatik dengan bumbu rempah khas",
    price: "Rp 28.000 – 36.000",
    category: "Nasi Kebuli",
    emoji: "🍚",
  },
  {
    name: "Ayam Goreng Rempah",
    description: "Ayam goreng bumbu rempah dengan nasi hangat",
    price: "Rp 21.000 – 32.000",
    category: "Promo",
    emoji: "🍛",
  },
];
