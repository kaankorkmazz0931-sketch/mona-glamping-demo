export interface Suite {
  id: string;
  name: string;
  type: string;
  description: string;
  capacity: number;
  size: string;
  amenities: string[];
  imageUrl: string;
  originalLabel: string;
  price: string;
}

export const suites: Suite[] = [
  {
    id: "ruby",
    name: "Ruby Caravan Suite",
    type: "Karavan",
    description: "Zeytin ağaçlarının gölgesinde, tamamen doğal ahşap ve sıcak tonlarla dekore edilmiş lüks karavan süiti. Çiftler için mükemmel bir romantik kaçış rotası.",
    capacity: 2,
    size: "18 m²",
    amenities: [
      "Çift Kişilik Yatak",
      "Özel Banyo & Duş",
      "Klima & Isıtma",
      "Özel Bahçe & Hamak",
      "Mini Mutfak & Çay Seti",
      "Ücretsiz Wi-Fi",
    ],
    imageUrl: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=1200",
    originalLabel: "Gerçek Mona Glamping fotoğrafı ile değiştirilecek",
    price: "4.500 TL",
  },
  {
    id: "emerald",
    name: "Emerald Tiny House",
    type: "Tiny House",
    description: "Doğayı içeri davet eden geniş cam cephesi, lüks iç tasarımı ve özel ahşap verandasında yer alan jakuzisiyle konforu zarafetle buluşturan elit süitimiz.",
    capacity: 2,
    size: "24 m²",
    amenities: [
      "Kral Boy Yatak",
      "Özel Veranda & Jakuzi",
      "Modern Banyo",
      "Şömine Tipi Isıtıcı",
      "Klima & Mini Buzdolabı",
      "Nespresso Kahve Makinesi",
    ],
    imageUrl: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=1200",
    originalLabel: "Gerçek Mona Glamping fotoğrafı ile değiştirilecek",
    price: "6.500 TL",
  },
  {
    id: "sapphire",
    name: "Sapphire A-Frame Suite",
    type: "A-Frame",
    description: "İskandinav mimarisi ile Akdeniz doğasının mükemmel harmanı. Yüksek tavanı, asma kat yatak odası ve önündeki özel ateş çukuru ile unutulmaz akşamlar için tasarlandı.",
    capacity: 3,
    size: "32 m²",
    amenities: [
      "1 Çift, 1 Tek Kişilik Yatak",
      "Özel Ateş Çukuru alanı",
      "Asma Kat Yatak Odası",
      "Geniş Veranda & Oturma Grubu",
      "Klima & Şık Mutfak",
      "Özel Banyo",
    ],
    imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200",
    originalLabel: "Gerçek Mona Glamping fotoğrafı ile değiştirilecek",
    price: "7.000 TL",
  },
  {
    id: "citrine",
    name: "Citrine Caravan Suite",
    type: "Karavan",
    description: "Bohem tarzın rahatlatıcı enerjisini yansıtan, vintage detaylarla zenginleştirilmiş özel tasarım karavan süit. Kendi verandasında sakinliğin tadını çıkarın.",
    capacity: 2,
    size: "16 m²",
    amenities: [
      "Çift Kişilik Yatak",
      "Özel Açık Hava Duş & Banyo",
      "Klima",
      "Özel Bahçe & Oturma Alanı",
      "Çay/Kahve İstasyonu",
      "Wi-Fi",
    ],
    imageUrl: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200",
    originalLabel: "Gerçek Mona Glamping fotoğrafı ile değiştirilecek",
    price: "4.000 TL",
  },
];
