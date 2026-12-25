import BrandIcon, { PlayLogo, type BrandName } from "./BrandIcon";
import ExternalArrow from "./ExternalArrow";

function brandOf(href: string): BrandName | undefined {
  const host = new URL(href).hostname.replace(/^www\./, "");
  if (host === "github.com") return "github";
  if (host === "medium.com") return "medium";
  return undefined;
}

const outline =
  "inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium text-fg transition hover:border-fg/40";

/** Adrese göre logosunu seçen bağlantı; Google Play kendi mağaza düğmesini alır. */
export default function LinkButton({
  href,
  label,
  context,
}: {
  href: string;
  label: string;
  context: string;
}) {
  const play = href.startsWith("https://play.google.com");
  const brand = brandOf(href);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${context}: ${label}`}
      className={
        play
          ? "inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-[#0d1117] px-4 text-white ring-1 ring-white/15 transition hover:bg-[#1c232d]"
          : outline
      }
    >
      {play ? <PlayLogo className="h-6 w-6" /> : brand && <BrandIcon name={brand} mono className="h-[18px] w-[18px]" />}
      {play ? (
        <span className="leading-tight">
          <span className="block text-[11px] text-white/75">Şimdi yayında</span>
          <span className="block text-sm font-semibold">Google Play</span>
        </span>
      ) : (
        label
      )}
      {!play && !brand && <ExternalArrow />}
    </a>
  );
}

/** Henüz yayınlanmamış uygulama: tıklanamaz, düğme gibi görünmez. */
export function PlaySoon({ label }: { label: string }) {
  return (
    <span className="inline-flex min-h-11 items-center gap-2 text-sm text-muted">
      <PlayLogo />
      {label}
    </span>
  );
}
