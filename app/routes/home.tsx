import type { Route } from "./+types/home";
import { ArrowUpRight, Mail } from "lucide-react";
import { about, profile, projects, toolbox, type Project } from "../data";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${profile.name} | Junior Full-Stack Developer` },
    { name: "description", content: profile.pitch },
  ];
}

// Screenshots live in public/projects. Matched to projects by their id in data.ts.
// A project with no entry here (or a missing file) simply shows no picture.
const projectImages: Record<string, { src: string; alt: string }> = {
  "01": { src: "/projects/invoicing.png", alt: "Invoicing App dashboard with charts" },
  "02": { src: "/projects/wosa-menu.jpg", alt: "Wosa menu page showing steak dishes" },
};

const statusStyle: Record<Project["status"], string> = {
  Complete: "bg-hazard text-iron",
  "In progress": "border border-hazard text-hazard",
  Planned: "border border-line text-ash",
};

function Hazard() {
  return <div aria-hidden className="hazard h-2 w-full" />;
}

function SectionTitle({ n, label }: { n: string; label: string }) {
  return (
    <h2 className="mb-8 font-mono text-sm uppercase tracking-widest text-hazard">
      {n} // {label}
    </h2>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const img = projectImages[p.id];
  return (
    <article className="flex flex-col border border-line bg-steel">
      <header className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-xs uppercase tracking-widest text-ash">
        <span>Project {p.id}</span>
        <span className={`px-2 py-0.5 ${statusStyle[p.status]}`}>{p.status}</span>
      </header>
      {img && (
        <img
          src={img.src}
          alt={img.alt}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="aspect-video w-full border-b border-line object-cover object-top"
        />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight">
          {p.title}
        </h3>
        <p className="mt-2 text-ash">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li
              key={s}
              className="border border-line px-2 py-1 font-mono text-xs text-chalk/80"
            >
              {s}
            </li>
          ))}
        </ul>
        {(p.live || p.code) && (
          <div className="mt-5 flex gap-5 font-mono text-sm uppercase tracking-wide">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-hazard hover:underline">
                Live <ArrowUpRight size={16} />
              </a>
            )}
            {p.code && (
              <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-chalk hover:text-hazard">
                Code <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line bg-iron/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-display text-xl font-extrabold uppercase tracking-tight">
            {profile.name}
            <span className="text-hazard">.</span>
          </a>
          <nav className="flex items-center gap-6">
            <div className="hidden gap-6 font-mono text-xs uppercase tracking-widest text-ash sm:flex">
              <a href="#projects" className="hover:text-hazard">Projects</a>
              <a href="#toolbox" className="hover:text-hazard">Toolbox</a>
              <a href="#about" className="hover:text-hazard">About</a>
            </div>
            <a
              href="#contact"
              className="chamfer bg-hazard px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-iron"
            >
              Hire me
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="relative overflow-hidden">
          <div
            aria-hidden
            className="blueprint absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          />
          <div className="relative mx-auto max-w-5xl px-5 pb-20 pt-16 sm:pt-24">
            <p className="font-mono text-xs uppercase tracking-widest text-hazard">
              {profile.eyebrow}
            </p>
            <h1 className="mt-5 font-display text-6xl font-black uppercase leading-[0.9] tracking-tighter sm:text-8xl">
              I diagnose.
              <br />
              I fix.
              <br />
              <span className="text-hazard">I ship.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ash">{profile.pitch}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="chamfer inline-flex items-center gap-2 bg-hazard px-6 py-3 font-display text-base font-bold uppercase tracking-wide text-iron"
              >
                Hire me <ArrowUpRight size={18} />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center border border-chalk/40 px-6 py-3 font-display text-base font-bold uppercase tracking-wide hover:border-hazard hover:text-hazard"
              >
                View projects
              </a>
            </div>
          </div>
        </section>

        <Hazard />

        <section id="projects" className="mx-auto max-w-5xl px-5 py-16">
          <SectionTitle n="01" label="Projects" />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </section>

        <section id="toolbox" className="border-y border-line bg-steel">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <SectionTitle n="02" label="Toolbox" />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {toolbox.map((g) => (
                <div key={g.group}>
                  <h3 className="mb-3 border-b border-hazard pb-2 font-display text-xl font-extrabold uppercase">
                    {g.group}
                  </h3>
                  <ul className="space-y-1.5 font-mono text-sm text-ash">
                    {g.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-3xl px-5 py-16">
          <SectionTitle n="03" label="About" />
          <div className="space-y-4 text-lg leading-relaxed text-chalk/90">
            {about.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </section>

        <Hazard />

        <section id="contact" className="mx-auto max-w-5xl px-5 py-20">
          <SectionTitle n="04" label="Contact" />
          <h2 className="font-display text-5xl font-black uppercase leading-none tracking-tighter sm:text-7xl">
            Need a developer?
            <br />
            <span className="text-hazard">Let's talk.</span>
          </h2>
          <p className="mt-5 text-ash">Based in {profile.location}. Open to roles anywhere in South Africa.</p>
          <a
            href={`mailto:${profile.email}`}
            className="chamfer mt-8 inline-flex items-center gap-2 bg-hazard px-6 py-3 font-display text-base font-bold uppercase tracking-wide text-iron"
          >
            <Mail size={18} /> {profile.email}
          </a>
          <div className="mt-6 flex gap-6 font-mono text-sm uppercase tracking-widest">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-hazard">GitHub</a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-hazard">LinkedIn</a>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-line px-5 py-6 text-center font-mono text-xs uppercase tracking-widest text-ash">
        Built on a phone // {new Date().getFullYear()}
      </footer>
    </div>
  );
}
