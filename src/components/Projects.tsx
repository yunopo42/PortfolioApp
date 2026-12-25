import { projects, type Project } from "@/data/content";
import ProjectStage from "./ProjectStage";
import Section from "./Section";
import Reveal from "./Reveal";

function Links({ p }: { p: Project }) {
  if (!p.links.length && !p.status) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
      {p.links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${p.name}: ${l.label}`}
          className="py-1 font-medium text-tech underline decoration-tech/40 underline-offset-4 transition hover:decoration-tech"
        >
          {l.label}
        </a>
      ))}
      {p.status && <span className="text-muted">{p.status}</span>}
    </div>
  );
}

function ProjectCard({ p, lead = false }: { p: Project; lead?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <ProjectStage p={p} lead={lead} />
      <div
        className={`flex flex-1 flex-col gap-4 p-6 ${
          lead ? "md:grid md:grid-cols-[1fr_1.5fr] md:gap-10 md:p-8" : ""
        }`}
      >
        <div>
          <h3
            className={`font-display font-semibold tracking-tight text-fg ${
              lead ? "text-3xl" : "text-2xl"
            }`}
          >
            {p.name}
          </h3>
          <p className="mt-1 text-sm text-travel">{p.tagline}</p>
        </div>
        <div className="flex flex-1 flex-col gap-4">
          <p className="text-sm leading-relaxed text-muted">{p.description}</p>
          <p className="text-xs leading-relaxed text-fg/80">
            <span className="sr-only">Teknolojiler: </span>
            {p.tags.join(" / ")}
          </p>
          <div className="mt-auto">
            <Links p={p} />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [lead, ...rest] = projects;
  return (
    <Section id="projeler" index="02" title="Projeler">
      <Reveal>
        <ProjectCard p={lead} lead />
      </Reveal>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 0.08}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
