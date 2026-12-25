// Sitedeki tüm içerik burada. Siteyi güncellemek için genelde
// sadece bu dosyayı düzenlemen yeterli.

// Sitenin canlı adresi. Deploy sonrası gerçek domain ile güncelle —
// sitemap, robots.txt ve sosyal medya kartları bu adresi kullanıyor.
export const siteUrl = "https://yunus-emre-atmaz.vercel.app";

export const profile = {
  name: "Yunus Emre Atmaz",
  title: "Bilgisayar Mühendisliği Öğrencisi",
  headline: "Üretken yapay zekâ geliştiricisi",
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

/** Instagram vitrini. Takipçi sayısı değiştikçe burayı güncelle. */
export const creator = {
  brand: "Bir Deli Gezgin",
  handle: "bir_deligezgin",
  followers: "3.300+",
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
  /** Kartın görsel sahnesinin zemin rengi (projenin kendi marka rengi). */
  accent: string;
  /** Tarayıcı çerçevesinde gösterilen yatay ekran görüntüsü. */
  web?: string;
  /** Telefon çerçevesinde gösterilen dikey ekran görüntüleri. */
  phones?: string[];
  /** Yalnızca ziyaretçinin açabildiği adresler: gizli repo linki koyma. */
  links: { label: string; href: string }[];
  /** Yayın durumu gibi kısa bir not. */
  status?: string;
};

// İlk proje tam genişlikte, diğerleri ikili sırada gösterilir.
export const projects: Project[] = [
  {
    name: "Ambarcı",
    tagline: "Yapay zekâ asistanlı stok takip sistemi",
    description:
      "Bitirme projem. Saha çalışanı asistana yazarak veya konuşarak stok işlemi başlatıyor, irsaliyeyi fotoğrafından okutuyor; yönetici her şeyi web panelinden izliyor. Asistan yalnızca öneri hazırlıyor: stok, kullanıcı onayladığında tek bir veritabanı transaction'ıyla değişiyor. Şirketlerin verileri birbirinden izole.",
    tags: ["NestJS", "Next.js", "React Native", "Expo", "TypeScript", "PostgreSQL", "Supabase", "Drizzle", "Zod", "Claude API"],
    accent: "#1e3a8a",
    web: "/projects/ambarci.webp",
    phones: ["/projects/ambarci-mobil.webp"],
    links: [
      { label: "Canlı panel", href: "https://ambarci-app.vercel.app" },
      { label: "Kaynak kod", href: "https://github.com/yunopo42/AmbarciApp" },
    ],
  },
  {
    name: "Pasaportik",
    tagline: "Damgalı dijital gezi pasaportu",
    description:
      "Gezilen ülke ve şehirleri damgaya dönüştüren Android uygulaması. Rotalar, uçuşlar, anılar ve günlük quiz bir arada; hesap ve sunucu yok, bütün kayıtlar telefonda kalıyor.",
    tags: ["Kotlin", "Jetpack Compose", "Clean Architecture", "Room", "Hilt", "WorkManager", "Mapbox"],
    accent: "#d9534f",
    phones: ["/projects/pasaportik-1.webp", "/projects/pasaportik-2.webp"],
    links: [{ label: "pasaportik.me", href: "https://pasaportik.me" }],
    status: "Yakında Google Play'de",
  },
  {
    name: "Temkinli Vakit",
    tagline: "Temkinli namaz vakitleri uygulaması",
    description:
      "Temkinli vakti ve ezan saatini birlikte gösteren Türkçe / İngilizce uygulama. Ezan saatinde bildirim, kıble pusulası, namaz takibi ve zikirmatik içeriyor; ana ekranın manzarası günün vaktine göre değişiyor.",
    tags: ["React Native", "Expo", "TypeScript", "Zustand", "expo-notifications", "expo-location"],
    accent: "#14503f",
    phones: ["/projects/vakit-1.webp", "/projects/vakit-2.webp"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.yunopo42.vakit" },
      { label: "temkinlivakit.site", href: "https://www.temkinlivakit.site/" },
    ],
  },
  {
    name: "Sat2Soil",
    tagline: "Çiftçiler için NASA verisiyle karar desteği",
    description:
      "NASA Space Apps Challenge 2026'da beş kişilik Hermes Five ekibiyle geliştirdik. Tarlanın iklim geçmişini NASA'dan çekip ürün rotasyonu ve su ihtiyacı için açıklanabilir seçenekler çıkarıyor. Pilot bölge Konya Ovası.",
    tags: ["FastAPI", "Python", "TypeScript", "Supabase"],
    accent: "#4a6b2a",
    web: "/projects/sat2soil.webp",
    links: [
      { label: "Canlı uygulama", href: "https://sat2-soil.vercel.app" },
      { label: "Kaynak kod", href: "https://github.com/yunopo42/Sat2Soil" },
    ],
  },
  {
    name: "FlowDesk",
    tagline: "Ekip, görev ve staj takip platformu",
    description:
      "TSE stajımda geliştirdim. Rol tabanlı yetkilendirme, GitHub bağlantılı görev teslimleri ve mentör inceleme akışı var; CSRF koruması, istek sınırlama ve e-posta doğrulama pytest ile test edildi.",
    tags: ["Python", "Flask", "SQLAlchemy", "Alembic", "Jinja2", "Tailwind CSS", "Chart.js", "pytest"],
    accent: "#4636c7",
    web: "/projects/flowdesk.webp",
    links: [
      { label: "Kaynak kod", href: "https://github.com/yunopo42/FlowDesk---Ekip_ve_Gorev_Yonetim_Sistemi" },
    ],
  },
  {
    name: "Otonom Sera 365",
    tagline: "Yapay zekâ destekli akıllı sera",
    description:
      "ESP32 sensörleri MQTT üzerinden Node.js backend'ine bağlanıyor; fan, pompa ve LED'i Random Forest modeli yönetiyor. ESP32-CAM görüntülerinden CNN ile bitki hastalığı tespiti yapıyor.",
    tags: ["Node.js", "Express", "MQTT", "Supabase", "TensorFlow.js", "Scikit-learn", "ESP32"],
    accent: "#0f5c5c",
    web: "/projects/otonom-sera.webp",
    links: [{ label: "Kaynak kod", href: "https://github.com/yunopo42/Otonom-Sera-365" }],
  },
  {
    name: "ErasmusHub",
    tagline: "Erasmus yönetim platformu",
    description:
      "Vize kontrol listesi, bütçe takibi, takvim ve dijital seyahat pasaportunu tek yerde toplayan full-stack web uygulaması. Koyu ve açık temayı destekliyor.",
    tags: ["Next.js 16", "React 19", "TypeScript", "SQLite", "CSS Modules"],
    accent: "#3b6fd4",
    web: "/projects/erasmushub.webp",
    links: [{ label: "Kaynak kod", href: "https://github.com/yunopo42/ErasmusApp" }],
  },
  {
    name: "Ultimate Finance Terminal",
    tagline: "Masaüstü finans takip uygulaması",
    description:
      "Altın, dolar ve euro fiyatlarını web'den çekip portföy değerini hesaplıyor, geçmişi grafikle gösteriyor ve eşik aşıldığında masaüstü alarmı veriyor. Veri, servis ve arayüz katmanları ayrı.",
    tags: ["Python", "CustomTkinter", "BeautifulSoup", "Matplotlib", "SQLite"],
    accent: "#46566b",
    web: "/projects/ultimate-finance.webp",
    links: [{ label: "Kaynak kod", href: "https://github.com/yunopo42/ULTIMATE-FINANCE-TERMINAL" }],
  },
  {
    name: "Vardiya & Personel Takip",
    tagline: "Clomosy ile personel yönetimi",
    description:
      "Yönetici vardiya atıyor, giriş ve çıkışları izliyor; çalışan izin ve mola taleplerini aynı uygulamadan gönderiyor. Personel girişi PIN koduyla yapılıyor.",
    tags: ["Clomosy", "Low-Code", "Mobil"],
    accent: "#2a7ab0",
    web: "/projects/vardiya.webp",
    links: [
      { label: "Kaynak kod", href: "https://github.com/yunopo42/Vardiya-Ve-Personel-Takip-Uygulamas-Clomosy" },
    ],
  },
  {
    name: "Teknofest Robotaksi",
    tagline: "Gerçek zamanlı şerit tespiti",
    description:
      "Otonom sürüş için video karelerinden şerit sınırlarını çıkaran görüntü işleme hattı: eşikleme, Canny kenar tespiti, Hough dönüşümü ve kontur tespiti.",
    tags: ["Python", "OpenCV", "NumPy"],
    accent: "#23272e",
    links: [],
  },
];

// Örnek site tasarımları. Her biri tek dosyalık, bağımsız bir HTML sayfası.
// Yeni tasarım eklemek için:
//   1. HTML dosyasını public/demo/<slug>.html olarak koy
//   2. 1440×900 kapak görselini public/images/tasarimlar/<slug>.jpg olarak koy
//   3. Aşağıdaki listeye bir kayıt ekle — /tasarimlar/<slug> sayfası kendiliğinden oluşur
export type Design = {
  slug: string;
  name: string;
  tagline: string;
  /** Kartın ve sayfanın üstündeki küçük etiket. */
  category: string;
  /** Kartta görünen kısa özet. */
  summary: string;
  /** Tanıtım sayfasındaki uzun açıklama. */
  description: string;
  highlights: string[];
  tags: string[];
  year: number;
  /** Kurgusal marka/ürün/fiyat içeriyorsa true — "konsept" rozeti gösterilir. */
  concept?: boolean;
};

export const designDemoUrl = (slug: string) => `/demo/${slug}.html`;
export const designCoverUrl = (slug: string) => `/images/tasarimlar/${slug}.jpg`;

export const designs: Design[] = [
  {
    slug: "lal-kolye",
    name: "LÂL — Pırlanta Kolye",
    tagline: "3D mücevher e-ticaret sitesi",
    category: "E-ticaret · Mücevher",
    summary:
      "Kurgusal bir mücevher markası için 3D e-ticaret sitesi. Kolyeler tarayıcıda gerçek zamanlı modelleniyor; kaydırdıkça biri dağılıp sıradakine dönüşüyor.",
    description:
      "Deneyim odaklı bir ürün sayfası denemesi. Açılıştaki Çağlayan kolyesi hazır bir 3D model değil: her taşı kodla üretilen briliant, markiz ve armut kesimlerden oluşuyor. Koleksiyon bölümünde aynı taşlar bir akıntıya kapılmış gibi dağılıp beş farklı kolyeye dönüşüyor.",
    highlights: [
      "Kodla üretilen 3D kolyeler — briliant, markiz ve armut kesim fasetler",
      "Işığı renklere ayıran özel pırlanta shader'ı; imleç ışığın yönünü belirliyor",
      "Kaydırmaya bağlı kamera yolculuğu ve 3D taşları takip eden etiketler",
      "Kaydırdıkça kendini çizen illüstrasyonun üzerine oturan kolye",
      "Çalışan sepet, ürün kartları ve mobil uyumlu düzen",
    ],
    tags: ["Three.js", "WebGL", "GLSL", "Lenis", "JavaScript"],
    year: 2026,
    concept: true,
  },
  {
    slug: "iki-akinti",
    name: "İki Akıntı",
    tagline: "Boğaz'ın iki katmanlı akıntısı üzerine etkileşimli anlatım",
    category: "Etkileşimli anlatım · Bilim",
    summary:
      "İstanbul Boğazı'nda üst üste, ters yönlere akan iki su katmanını anlatan etkileşimli bir hikâye sayfası.",
    description:
      "Boğaz'da yüzeydeki az tuzlu Karadeniz suyu güneye, altındaki tuzlu Akdeniz suyu kuzeye akar. Sayfa bu olayı imleçle gezilen bir boyuna kesit, 1680'deki Marsili deneyi ve kaydırdıkça Karadeniz'den Marmara'ya inen bir vapur yolculuğuyla anlatıyor.",
    highlights: [
      "İmleçle gezilen boyuna kesit: her noktanın derinliği, tuzluluğu ve akıntı yönü",
      "Parçacıklarla canlandırılan iki katmanlı akıntı",
      "Marsili'nin 1680 deneyini anlatan çizimler",
      "Kaydırdıkça ilerleyen vapur rotası ve ölçü sayaçları",
      "Akıntıya göre şekillenen, isteğe bağlı su sesi",
    ],
    tags: ["Canvas 2D", "SVG", "Web Audio", "JavaScript"],
    year: 2026,
  },
  {
    slug: "silikon-atolyesi",
    name: "Silikon Atölyesi",
    tagline: "Bilgisayar donanımı için 3D etkileşimli atlas",
    category: "Eğitim · 3D etkileşim",
    summary:
      "Bilgisayar kasasının içini parça parça tanıtan 3D atlas. Parçaları incele, doğru sırayla birleştir, arızaları teşhis et, kendi sistemini tasarla.",
    description:
      "Orta seviye bir oyun bilgisayarının yedi temel parçasını 3D bir kasanın içinde anlatan etkileşimli bir öğrenme aracı. Öğren, Birleştir, Teşhis ve Tasarla olmak üzere dört modu var; sisteme güç verildiğinde veri akışı ve ısı haritası canlı olarak izlenebiliyor.",
    highlights: [
      "Dört mod: Öğren, Birleştir, Teşhis, Tasarla",
      "Kaydırdıkça kasanın içinde dolaşan dokuz duraklı kamera turu",
      "Sürükle-bırak kurulum; sıra yanlışsa sahne durup nedenini söylüyor",
      "Altı arıza vakası, canlı veri akışı ve termal kamera görünümü",
      "Seçilen parçalara göre güç bütçesi hesabı",
    ],
    tags: ["Three.js", "WebGL", "Web Audio", "JavaScript"],
    year: 2026,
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
      "Claude API",
      "Ajan ve araç çağırma",
      "Embedding ve anlamsal arama",
      "Hugging Face",
      "PyTorch",
      "TensorFlow",
      "TensorFlow.js",
      "Keras",
      "Scikit-learn",
      "OpenCV",
      "Random Forest",
      "CNN",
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
      "Claude Code",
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
