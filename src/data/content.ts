// Sitedeki tüm içerik burada. Siteyi güncellemek için genelde
// sadece bu dosyayı düzenlemen yeterli.

// Sitenin canlı adresi. Deploy sonrası gerçek domain ile güncelle —
// sitemap, robots.txt ve sosyal medya kartları bu adresi kullanıyor.
export const siteUrl = "https://yunus-emre-atmaz.vercel.app";

export const profile = {
  name: "Yunus Emre Atmaz",
  title: "Bilgisayar Mühendisliği Öğrencisi",
  tagline: "Kod yazan gezgin",
  location: "Konya, Türkiye",
  email: "yunusemreatmaz@gmail.com",
  summary:
    "KTO Karatay Üniversitesi'nde 4. sınıf bilgisayar mühendisliği öğrencisiyim (GNO 3.42, tam burslu); Lublin Teknik Üniversitesi'nde Erasmus+ ile yapay zekâ ve makine öğrenmesi üzerine bir dönem geçirdim. Full-stack web ve mobil uygulama geliştirme, yapay zekâ tabanlı sistemler, IoT otomasyonu ve görüntü işleme üzerine uygulamalı deneyimim var; MVP geliştirme ile UI/UX tasarımına ilgi duyuyor, backend teknolojilerini yapay zekâ ajan (AI agent) framework'leri ve sade arayüzlerle birleştirerek işlevsel, kullanıcı dostu yazılımlar geliştiriyorum.",
  travelBlurb:
    "Kod yazmadığım zamanlarda sırt çantamla yollardayım. 17 ülke gezdim ve gezdiğim her yeri kameraya alıp 3.000+ kişilik bir izleyici kitlesiyle paylaşıyorum.",
};

export const links = {
  github: "https://github.com/yunopo42",
  linkedin: "https://www.linkedin.com/in/yunus-emre-atmaz/",
  youtube: "https://www.youtube.com/@yunusemreatmaz8519",
  instagram: "https://instagram.com/bir_deligezgin",
  email: "mailto:yunusemreatmaz@gmail.com",
};

export const education = [
  {
    school: "KTO Karatay Üniversitesi",
    degree: "Bilgisayar Mühendisliği (Lisans)",
    period: "2022 — Devam ediyor",
    detail: "GPA 3.42 / 4.00 · Tam Burslu",
  },
  {
    school: "Lublin Teknik Üniversitesi",
    degree: "Erasmus+ Değişim Programı, Bilgisayar Bilimleri",
    period: "2025 — 2026",
    detail: "GPA 3.85 / 4.00 · Yapay Zekâ, Makine Öğrenmesi, İleri Python",
  },
];

export const experience = [
  {
    role: "Yazılım Mühendisliği Stajyeri",
    company: "Türk Standartları Enstitüsü (TSE) · Ankara",
    period: "Tem — Ağu 2026",
    bullets: [
      "Yazılım ekipleri, mentörler ve stajyerler için ekip, görev ve staj takip platformu «FlowDesk»i geliştirdim (Python, Flask, SQLAlchemy, Jinja2, Tailwind CSS, Chart.js).",
      "Rol tabanlı yetkilendirme (Admin / Member / Intern) ve GitHub bağlantılı görev teslimleri için mentör inceleme akışı tasarladım.",
      "CSRF koruması, parola hashleme, istek sınırlama ve e-posta doğrulama uyguladım; uygulamayı pytest test paketiyle doğruladım.",
    ],
  },
  {
    role: "Yazılım Mühendisliği Stajyeri",
    company: "Atiker Yazılım A.Ş. · Konya",
    period: "2025",
    bullets: [
      "Clomosy ve TRObject ile mobil ve masaüstünde çalışan, dinamik sayfa yapısına sahip «StoLog» stok ve lojistik yönetim uygulamasını geliştirdim.",
      "Giriş / kayıt, grafikli KPI dashboard'u, stok CRUD işlemleri ve sevkiyat takip modüllerini hayata geçirdim.",
      "SQLite PK/FK kısıtları, parametreli SQL sorguları ve transaction yönetimiyle veri bütünlüğünü sağladım.",
    ],
  },
];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  href?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Ambarcı",
    tagline: "Yapay zekâ asistanlı çok şirketli stok takip sistemi",
    description:
      "Bitirme projem (Senior Design): saha çalışanlarının mobil uygulamadaki yapay zekâ asistanıyla yazarak veya konuşarak stok işlemi yaptığı, yöneticilerin ise web panelinden yönettiği çok şirketli stok takip sistemi. Mobil (Expo) ve web (Next.js) aynı REST API'yi (NestJS) kullanıyor; veriler Supabase PostgreSQL'de, şirketler arası izolasyon ve kimlik doğrulama ile tutuluyor. Asistan yalnızca öneri üretiyor; stok ancak kullanıcı onayladığında tek bir veritabanı transaction'ıyla değişiyor. Ortak Zod şemaları API ve istemcilerde aynı tipleri paylaşıyor; ürünler Excel/CSV ile içe aktarılabiliyor.",
    tags: [
      "NestJS",
      "Next.js",
      "Expo",
      "React Native",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Zod",
      "Claude API",
    ],
    href: "https://ambarci-app.vercel.app",
    featured: true,
  },
  {
    name: "FlowDesk",
    tagline: "Ekip, görev ve staj takip platformu",
    description:
      "TSE stajım kapsamında geliştirdiğim; yazılım ekipleri, mentörler ve stajyerler için ekip, görev ve staj takip platformu. Rol tabanlı yetkilendirme (Admin / Member / Intern), GitHub bağlantılı görev teslimleri için mentör inceleme akışı, CSRF koruması, parola hashleme, istek sınırlama ve e-posta doğrulama içeriyor; uygulama pytest test paketiyle doğrulandı.",
    tags: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "Alembic",
      "Jinja2",
      "Tailwind CSS",
      "Chart.js",
      "pytest",
    ],
    href: "https://github.com/yunopo42/FlowDesk-TaskManagementSystemForTeams",
    featured: true,
  },
  {
    name: "Otonom Sera 365",
    tagline: "Yapay zekâ destekli akıllı sera sistemi",
    description:
      "Donanım, backend, yapay zekâ ve web arayüzünü birleştiren uçtan uca IoT sera sistemi. Node.js + Express backend'i Render üzerinde çalışıyor, ESP32 cihazlarıyla HiveMQ Cloud üzerinden MQTT ile gerçek zamanlı haberleşiyor. Sensör verileri ve AI analiz sonuçları Supabase PostgreSQL'de tutuluyor; fan, pompa ve LED kontrolü Python ile eğitilmiş Random Forest modeliyle otonom olarak yapılıyor. TensorFlow.js ve ESP32-CAM ile CNN tabanlı bitki hastalığı tespiti de mevcut.",
    tags: [
      "Node.js",
      "Express",
      "MQTT",
      "Supabase",
      "PostgreSQL",
      "TensorFlow.js",
      "ESP32",
      "Random Forest",
    ],
    href: "https://github.com/yunopo42/Otonom-Sera-365",
    featured: true,
  },
  {
    name: "Pasaportik",
    tagline: "Cihazda çalışan gezi günlüğü uygulaması",
    description:
      "Gezdiğim ülke ve şehirleri damgalı bir dijital pasaportta toplayan Android gezi günlüğü uygulaması: hayal listesi, telefonda kalan anılar, rotalar ve uçuşlar, günlük quiz. Hesap, sunucu veya bulut olmadan her şey tamamen cihazda çalışıyor. Jetpack Compose (Material 3) ile MVVM + Clean Architecture üzerine kuruldu; Room ile yerel veri, Hilt ile bağımlılık yönetimi, WorkManager ile arka plan işleri ve Mapbox Maps SDK ile harita görünümü içeriyor.",
    tags: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Clean Architecture",
      "Room",
      "Hilt",
      "WorkManager",
      "Mapbox",
    ],
    featured: true,
  },
  {
    name: "ErasmusHub",
    tagline: "Full-stack Erasmus yönetim platformu",
    description:
      "Next.js 16 App Router ve TypeScript ile yazılmış full-stack Erasmus yönetim uygulaması. Backend mantığı Next.js API Routes üzerinde, veritabanı better-sqlite3 ile SQLite. React 19 bileşenleri, CSS Modules ve next-themes ile koyu/açık tema desteği içeriyor. Akıllı dashboard, vize kontrol listesi, bütçe takibi, onboarding akışı ve dijital seyahat pasaportu özellikleri var.",
    tags: ["Next.js 16", "TypeScript", "React 19", "SQLite", "API Routes"],
    href: "https://github.com/yunopo42/ErasmusApp",
  },
  {
    name: "Temkinli Vakit",
    tagline: "Konum tabanlı namaz vakitleri uygulaması",
    description:
      "Temkin dakikalarını da hesaba katan, konuma göre namaz vakitlerini gösteren ve bildirimlerle hatırlatan iki dilli (TR / EN) mobil uygulama. React Native (Expo) ve TypeScript ile geliştirildi; konum ve arka plan görevleri için expo-location / expo-background-task, yerel bildirimler için expo-notifications, durum yönetimi için Zustand ve kimlik doğrulama ile senkronizasyon için Supabase kullanıyor. KVKK uyumu, veri minimizasyonu ve açık rıza akışları tasarımın merkezinde.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "Zustand",
      "expo-notifications",
      "KVKK",
    ],
  },
  {
    name: "Vardiya & Personel Takip",
    tagline: "Clomosy ile geliştirilmiş mobil takip uygulaması",
    // TODO: Açıklamayı kendi cümlelerinle netleştir — hangi özellikler var,
    // staj/iş kapsamında mı yapıldı vb.
    description:
      "Clomosy düşük kodlu (low-code) platformu üzerinde geliştirilmiş, ekiplerin vardiya ve personel takibini kolaylaştıran mobil uygulama. Personel kayıtları ve vardiya planlaması tek yerden yönetiliyor.",
    tags: ["Clomosy", "Low-Code", "Mobil"],
    href: "https://github.com/yunopo42/Vardiya-Ve-Personel-Takip-Uygulamas-Clomosy",
  },
  {
    name: "Ultimate Finance Terminal",
    tagline: "Masaüstü finans takip uygulaması",
    description:
      "Python ve CustomTkinter ile geliştirilmiş, katmanlı (veri / servis / arayüz) mimariye sahip masaüstü finans uygulaması. requests ve BeautifulSoup ile altın, dolar ve euro fiyatlarını anlık takip ediyor; portföy takibi, Matplotlib ile geçmiş fiyat grafikleri, SQLite ile veri kalıcılığı ve eşik tabanlı masaüstü fiyat alarmları sunuyor.",
    tags: ["Python", "CustomTkinter", "BeautifulSoup", "Matplotlib", "SQLite"],
    href: "https://github.com/yunopo42/ULTIMATE-FINANCE-TERMINAL",
  },
  {
    name: "Teknofest Robotaxi",
    tagline: "Gerçek zamanlı şerit tespit sistemi",
    description:
      "Otonom sürüş senaryoları için OpenCV ile gerçek zamanlı şerit tespit hattı. Canny kenar tespiti, Hough dönüşümü, eşikleme ve kontur tespiti tekniklerini kullanarak sürekli video karelerinden şerit sınırlarını çıkarıyor.",
    tags: ["Python", "OpenCV", "NumPy", "Computer Vision"],
    href: "https://github.com/yunopo42/ROBOTAKSI",
  },
];

export const skills = [
  {
    group: "Diller",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Kotlin",
      "Java",
      "C",
      "SQL",
      "Dart (Flutter)",
    ],
  },
  {
    group: "Backend & Veritabanı",
    items: [
      "Flask",
      "SQLAlchemy",
      "NestJS",
      "Node.js",
      "Express",
      "Next.js API Routes",
      "PostgreSQL",
      "Supabase",
      "SQLite",
    ],
  },
  {
    group: "Mobil",
    items: [
      "React Native",
      "Expo",
      "Jetpack Compose",
      "Room",
      "Zustand",
      "Clean Architecture",
    ],
  },
  {
    group: "Yapay Zekâ & ML",
    items: [
      "TensorFlow",
      "TensorFlow.js",
      "Keras",
      "Scikit-learn",
      "OpenCV",
      "Random Forest",
      "CNN",
      "LLM Entegrasyonu",
    ],
  },
  {
    group: "Frontend",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "CSS3 / CSS Modules",
      "Jinja2",
      "Chart.js",
      "CustomTkinter",
    ],
  },
  {
    group: "IoT & Donanım",
    items: [
      "ESP32",
      "ESP32-CAM",
      "MQTT (HiveMQ Cloud)",
      "DHT22",
      "LDR",
      "Toprak Nemi Sensörü",
      "OLED Ekran",
    ],
  },
  {
    group: "Araçlar",
    items: [
      "Git",
      "Docker",
      "Linux",
      "pytest",
      "Render",
      "Cursor",
      "Google Antigravity",
      "Claude",
    ],
  },
];

export const certificates = [
  "İHA-1 Drone Pilotu Sertifikası",
  "Python & TensorFlow — BTK Akademi",
  "Java Programlama — BTK Akademi",
  "Zararlı Yazılım Analizi — Kapsül",
  "Etik Hacking — Udemy",
  "Ağ Saldırıları — Udemy",
  "CubeSat Tasarımı — Kapsül",
];

export const languages = [
  { name: "Türkçe", level: "Ana dil" },
  { name: "İngilizce", level: "B2 / C1 — Profesyonel çalışma yeterliliği" },
];

// Gezilen yerler. Giriş animasyonundaki harita ve "Gezi" bölümü
// bu listeden besleniyor. Sıra = rota çizim sırası.
export type Place = {
  city: string;
  country: string;
  lat: number;
  lon: number;
  home?: boolean;
};

/** Giriş animasyonundaki uçuş rotası: ev + gezilen ülkelerin başkentleri. */
export const introRoute: Place[] = [
  { city: "Konya", country: "Türkiye", lat: 37.87, lon: 32.48, home: true },
  { city: "İstanbul", country: "Türkiye", lat: 41.01, lon: 28.98 },
  { city: "Sofya", country: "Bulgaristan", lat: 42.7, lon: 23.32 },
  { city: "Bükreş", country: "Romanya", lat: 44.43, lon: 26.1 },
  { city: "Üsküp", country: "Makedonya", lat: 41.99, lon: 21.43 },
  { city: "Priştine", country: "Kosova", lat: 42.66, lon: 21.16 },
  { city: "Belgrad", country: "Sırbistan", lat: 44.79, lon: 20.45 },
  { city: "Budapeşte", country: "Macaristan", lat: 47.5, lon: 19.04 },
  { city: "Viyana", country: "Avusturya", lat: 48.21, lon: 16.37 },
  { city: "Bratislava", country: "Slovakya", lat: 48.15, lon: 17.11 },
  { city: "Prag", country: "Çekya", lat: 50.08, lon: 14.44 },
  { city: "Varşova", country: "Polonya", lat: 52.23, lon: 21.01 },
  { city: "Berlin", country: "Almanya", lat: 52.52, lon: 13.4 },
  { city: "Amsterdam", country: "Hollanda", lat: 52.37, lon: 4.9 },
  { city: "Brüksel", country: "Belçika", lat: 50.85, lon: 4.35 },
  { city: "Paris", country: "Fransa", lat: 48.86, lon: 2.35 },
  { city: "Roma", country: "İtalya", lat: 41.9, lon: 12.5 },
  { city: "Vatikan", country: "Vatikan", lat: 41.9, lon: 12.45 },
];

/**
 * Gezilen iller. İsimler turkey-map-react paketindeki resmî il
 * adlarıyla birebir aynı olmalı (örn. "Afyon" değil "Afyonkarahisar"),
 * yoksa harita o ili boyayamaz.
 */
export const visitedProvinces = [
  "Afyonkarahisar",
  "Aksaray",
  "Ankara",
  "Antalya",
  "Ardahan",
  "Aydın",
  "Bartın",
  "Bolu",
  "Burdur",
  "Bursa",
  "Çanakkale",
  "Çankırı",
  "Çorum",
  "Denizli",
  "Diyarbakır",
  "Erzurum",
  "Eskişehir",
  "Gaziantep",
  "Giresun",
  "Hatay",
  "Isparta",
  "İstanbul",
  "İzmir",
  "Kahramanmaraş",
  "Karabük",
  "Karaman",
  "Kars",
  "Kastamonu",
  "Kırıkkale",
  "Kırşehir",
  "Kocaeli",
  "Konya",
  "Muğla",
  "Nevşehir",
  "Niğde",
  "Ordu",
  "Rize",
  "Sakarya",
  "Samsun",
  "Şanlıurfa",
  "Trabzon",
];

/** Gezilen Avrupa ülkeleri. code = ISO 3166-1 alpha-2, bayrak için kullanılıyor. */
export type EuroCountry = { country: string; capital: string; code: string };

export const europeCountries: EuroCountry[] = [
  { country: "Makedonya", capital: "Üsküp", code: "mk" },
  { country: "Sırbistan", capital: "Belgrad", code: "rs" },
  { country: "Kosova", capital: "Priştine", code: "xk" },
  { country: "Macaristan", capital: "Budapeşte", code: "hu" },
  { country: "Slovakya", capital: "Bratislava", code: "sk" },
  { country: "Çekya", capital: "Prag", code: "cz" },
  { country: "Polonya", capital: "Varşova", code: "pl" },
  { country: "Almanya", capital: "Berlin", code: "de" },
  { country: "Hollanda", capital: "Amsterdam", code: "nl" },
  { country: "Belçika", capital: "Brüksel", code: "be" },
  { country: "Fransa", capital: "Paris", code: "fr" },
  { country: "İtalya", capital: "Roma", code: "it" },
  { country: "Avusturya", capital: "Viyana", code: "at" },
  { country: "Romanya", capital: "Bükreş", code: "ro" },
  { country: "Bulgaristan", capital: "Sofya", code: "bg" },
  { country: "Vatikan", capital: "Vatikan", code: "va" },
];

export const travelStats = {
  provinces: visitedProvinces.length, // 41
  europeCountries: europeCountries.length, // 16
  europeCities: 23,
  /** Avrupa ülkeleri + Türkiye */
  countries: europeCountries.length + 1, // 17
};
