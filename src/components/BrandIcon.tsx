import icons from "@/data/brand-icons.json";

export type BrandName = keyof typeof icons;

/** Teknoloji etiketi → logo. Listede olmayan etiketler yalnızca yazıyla görünür. */
const BY_LABEL: Record<string, BrandName> = {
  NestJS: "nestjs",
  "Next.js": "nextdotjs",
  "Next.js 16": "nextdotjs",
  "Next.js API Routes": "nextdotjs",
  React: "react",
  "React 19": "react",
  "React Native": "react",
  Expo: "expo",
  TypeScript: "typescript",
  JavaScript: "javascript",
  PostgreSQL: "postgresql",
  Supabase: "supabase",
  Drizzle: "drizzle",
  Zod: "zod",
  "Claude API": "claude",
  Claude: "claude",
  Kotlin: "kotlin",
  "Jetpack Compose": "jetpackcompose",
  Mapbox: "mapbox",
  Python: "python",
  Flask: "flask",
  SQLAlchemy: "sqlalchemy",
  Jinja2: "jinja",
  "Tailwind CSS": "tailwindcss",
  "Chart.js": "chartdotjs",
  pytest: "pytest",
  "Node.js": "nodedotjs",
  Express: "express",
  MQTT: "mqtt",
  "MQTT (HiveMQ Cloud)": "hivemq",
  TensorFlow: "tensorflow",
  "TensorFlow.js": "tensorflow",
  Keras: "keras",
  "Scikit-learn": "scikitlearn",
  ESP32: "espressif",
  "ESP32-CAM": "espressif",
  SQLite: "sqlite",
  OpenCV: "opencv",
  NumPy: "numpy",
  "Three.js": "threedotjs",
  WebGL: "webgl",
  "Hugging Face": "huggingface",
  PyTorch: "pytorch",
  FastAPI: "fastapi",
  Docker: "docker",
  Git: "git",
  Linux: "linux",
  Cursor: "cursor",
  Java: "openjdk",
  C: "c",
  "Dart (Flutter)": "flutter",
  "CSS Modules": "css",
  "CSS3 / CSS Modules": "css",
  Render: "render",
};

export const brandFor = (label: string): BrandName | undefined => BY_LABEL[label];

/** Rengi zeminde kaybolan (siyaha ya da beyaza yakın) logolar metin renginde çizilir. */
function visibleColor(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const light = 0.299 * r + 0.587 * g + 0.114 * b;
  return light < 70 || light > 205 ? "currentColor" : hex;
}

export default function BrandIcon({
  name,
  className = "h-4 w-4",
  mono = false,
}: {
  name: BrandName;
  className?: string;
  mono?: boolean;
}) {
  const icon = icons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${mono ? "" : "dark:brightness-130"} ${className}`}
      fill={mono ? "currentColor" : visibleColor(icon.hex)}
      aria-hidden
    >
      <path d={icon.path} />
    </svg>
  );
}

/** Google Play üçgeninin dört renkli hâli. */
export function PlayLogo({ className = "h-5 w-5" }: { className?: string }) {
  const [right, left, top, bottom] = icons.googleplay.path
    .split(/(?=M)/)
    .flatMap((p) => p.split(/(?<=z)(?=m)/));
  // Alt yollar göreli "m" ile başlıyor; her birini kendi başlangıcına taşıyoruz.
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden>
      <path d={right} fill="#fbbc04" />
      <path d={left} fill="#4285f4" />
      <path d={top.replace(/^m/, "M1.337 .924m")} fill="#34a853" />
      <path d={bottom} fill="#ea4335" />
    </svg>
  );
}
