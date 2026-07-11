export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  category: 'cut' | 'color' | 'care' | 'styling' | 'consultation';
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'color' | 'cut' | 'styling';
  description: string;
}

export interface OpeningHour {
  day: string;
  dayIndex: number; // 0 for Sunday, 1 for Monday, etc.
  hours: string;
  openTime?: string; // "HH:MM"
  closeTime?: string; // "HH:MM"
  closed: boolean;
}

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Strzyżenie damskie z modelowaniem',
    description: 'Precyzyjne cięcie dopasowane do kształtu twarzy, rodzaju włosów i Twojego stylu życia. Usługa obejmuje mycie z masażem głowy, pielęgnację oraz profesjonalną stylizację.',
    price: 'od 120 zł',
    duration: '60 - 90 min',
    category: 'cut'
  },
  {
    id: 's2',
    name: 'Strzyżenie grzywki / Odświeżenie linii',
    description: 'Szybka korekta grzywki lub podcięcie samych końcówek w celu utrzymania idealnego kształtu fryzury między pełnymi wizytami.',
    price: 'od 40 zł',
    duration: '20 - 30 min',
    category: 'cut'
  },
  {
    id: 's3',
    name: 'Koloryzacja jednolita',
    description: 'Pokrycie odrostu lub pełna koloryzacja ton w ton przy użyciu luksusowych, bezpiecznych dla struktury włosa barwników nadających niesamowity blask.',
    price: 'od 220 zł',
    duration: '120 min',
    category: 'color'
  },
  {
    id: 's4',
    name: 'Balayage / Refleksy',
    description: 'Subtelne, naturalnie wyglądające rozjaśnienia imitujące dotyk słońca. Dodają fryzurze niesamowitej trójwymiarowości i optycznej objętości.',
    price: 'od 280 zł',
    duration: '150 - 180 min',
    category: 'color'
  },
  {
    id: 's5',
    name: 'Sombre / Ombre / AirTouch',
    description: 'Najnowocześniejsze techniki płynnego przejścia tonalnego. Niezwykle naturalny efekt bez widocznej linii odrostu, dopasowany indywidualnie do Twojej urody.',
    price: 'od 340 zł',
    duration: '180 - 240 min',
    category: 'color'
  },
  {
    id: 's6',
    name: 'Rytuał Sauny na Włosy z ampułką',
    description: 'Głęboko nawilżający zabieg z użyciem pary wodnej i ozonu, który otwiera łuski włosa, wprowadzając skoncentrowane składniki odżywcze w głąb ich struktury.',
    price: 'od 100 zł',
    duration: '45 min',
    category: 'care'
  },
  {
    id: 's7',
    name: 'Luksusowy Botox na włosy',
    description: 'Zabieg intensywnie regenerujący, który uzupełnia ubytki w strukturze włosa, eliminuje puszenie, nadaje jedwabistą miękkość i lustrzany połysk.',
    price: 'od 180 zł',
    duration: '90 min',
    category: 'care'
  },
  {
    id: 's8',
    name: 'Keratynowe prostowanie / Odbudowa',
    description: 'Głębokie nasycenie włosów keratyną w celu ich maksymalnego wygładzenia, wyprostowania i rekonstrukcji uszkodzonych wiązań.',
    price: 'od 350 zł',
    duration: '120 - 180 min',
    category: 'care'
  },
  {
    id: 's9',
    name: 'Stylizacja okolicznościowa / Fale',
    description: 'Profesjonalne ułożenie włosów na wyjątkowe okazje: eleganckie upięcia, hollywoodzkie fale czy zmysłowy nieład.',
    price: 'od 130 zł',
    duration: '60 - 90 min',
    category: 'styling'
  },
  {
    id: 's10',
    name: 'Próbna i właściwa stylizacja ślubna',
    description: 'Kompleksowa usługa kreowania Twojej wymarzonej fryzury ślubnej, poprzedzona szczegółową konsultacją i próbnym czesaniem.',
    price: 'od 250 zł',
    duration: '90 - 120 min',
    category: 'styling'
  },
  {
    id: 's11',
    name: 'Indywidualna konsultacja fryzjerska',
    description: 'Profesjonalne badanie stanu skóry głowy i struktury włosa, dobór idealnej formy strzyżenia, tonacji kolorystycznej oraz spersonalizowany plan pielęgnacji domowej.',
    price: 'Bezpłatna do usługi',
    duration: '15 - 20 min',
    category: 'consultation'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Karolina W.',
    rating: 5,
    text: 'Polecam p. Kasię J. Włosy są ścięte rewelacyjnie, wystarczy je tylko wysuszyć, układają się same. Przemiła obsługa pełen komfort i relaks, aż chce się tam przebywać. Długo nie mogłam znaleźć swojego fryzjera i w końcu znalazłam. Polecam!',
    date: '3 tygodnie temu'
  },
  {
    id: 'r2',
    author: 'Anna M.',
    rating: 5,
    text: 'Pani Kasia czyni cuda na włosach. Przemiła atmosfera. Polecam w 100%',
    date: 'Miesiąc temu'
  },
  {
    id: 'r3',
    author: 'Magdalena S.',
    rating: 5,
    text: 'Bardzo profesjonalne podejście Pani Kasi oraz miła obsługa i atmosfera. Polecam wszystkim',
    date: '2 miesiące temu'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    url: 'https://i.ibb.co/fdWnYynf/623438808-1744349566481662-9101650816999678121-n.jpg',
    title: 'Głęboki trójwymiarowy balayage',
    category: 'color',
    description: 'Naturalne, słoneczne refleksy z płynnym przejściem tonalnym.'
  },
  {
    id: 'g2',
    url: 'https://i.ibb.co/wrwRWSFn/622797875-1744349643148321-5472624390660184293-n.jpg',
    title: 'Eleganckie chłodne refleksy',
    category: 'color',
    description: 'Precyzyjna chłodna tonacja z zachowaniem zdrowej struktury włosa.'
  },
  {
    id: 'g3',
    url: 'https://i.ibb.co/VY5LFSpw/624828658-1744349739814978-4662636199702926004-n.jpg',
    title: 'Ciepły beżowy blond',
    category: 'color',
    description: 'Świetlista koloryzacja nadająca objętości i naturalnego blasku.'
  },
  {
    id: 'g4',
    url: 'https://i.ibb.co/JwvcXB4F/623801662-1744349759814976-3839461592130926848-n.jpg',
    title: 'Klasyczna, gładka stylizacja',
    category: 'styling',
    description: 'Perfekcyjnie wygładzone włosy pełne elastyczności i luksusowego połysku.'
  },
  {
    id: 'g5',
    url: 'https://i.ibb.co/QvVSyR83/622790613-1744349766481642-5919510940870239314-n.jpg',
    title: 'Stylowe, naturalne fale',
    category: 'styling',
    description: 'Lekka, kobieca stylizacja codzienna i okolicznościowa.'
  },
  {
    id: 'g6',
    url: 'https://i.ibb.co/27kPCmG8/625780550-1744349736481645-3678203920355100133-n.jpg',
    title: 'Precyzyjne cięcie i modelowanie',
    category: 'cut',
    description: 'Perfekcyjny kształt fryzury podkreślający rysy twarzy.'
  },
  {
    id: 'g7',
    url: 'https://i.ibb.co/PZNCmMzy/622576974-1744349579814994-3336572197919836511-n.jpg',
    title: 'Złocisty, promienny blond',
    category: 'color',
    description: 'Bogaty, wielowymiarowy odcień blondu odbijający światło.'
  },
  {
    id: 'g8',
    url: 'https://i.ibb.co/fGxqxbFX/625452761-1744349659814986-8051558962639023743-n.jpg',
    title: 'Jedwabista gładkość po pielęgnacji',
    category: 'styling',
    description: 'Włosy zrewitalizowane, gładkie i odżywione od nasady po końce.'
  }
];

export const OPENING_HOURS: OpeningHour[] = [
  { day: 'Poniedziałek', dayIndex: 1, hours: '09:00 - 20:00', openTime: '09:00', closeTime: '20:00', closed: false },
  { day: 'Wtorek', dayIndex: 2, hours: '08:00 - 18:00', openTime: '08:00', closeTime: '18:00', closed: false },
  { day: 'Środa', dayIndex: 3, hours: '08:00 - 18:00', openTime: '08:00', closeTime: '18:00', closed: false },
  { day: 'Czwartek', dayIndex: 4, hours: '08:00 - 18:00', openTime: '08:00', closeTime: '18:00', closed: false },
  { day: 'Piątek', dayIndex: 5, hours: '08:00 - 18:00', openTime: '08:00', closeTime: '18:00', closed: false },
  { day: 'Sobota', dayIndex: 6, hours: '08:00 - 14:00', openTime: '08:00', closeTime: '14:00', closed: false },
  { day: 'Niedziela', dayIndex: 0, hours: 'Zamknięte', closed: true }
];
