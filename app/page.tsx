import { site } from "@/content/site";
import { Burst, CurlyArrow, SmileyWindow, Sparkle, Squiggle } from "@/components/Stickers";

const box = "border-[3px] border-ink";

function SectionTitle({ kicker, children }: { kicker: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <p className="font-hand text-2xl -rotate-2 inline-block">{kicker}</p>
      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">{children}</h2>
      <Squiggle className="mt-2 h-4 w-40" />
    </div>
  );
}

export default function Home() {
  const marquee = [...site.stack, ...site.stack];

  return (
    <>
      {/* NAV */}
      <header className="sticky top-0 z-40 px-4 pt-4 sm:px-8">
        <nav
          className={`${box} mx-auto flex max-w-6xl items-center justify-between bg-white px-3 py-2 shadow-brutal`}
        >
          <a href="#top" className="flex items-center gap-2 text-lg font-bold">
            <Sparkle className="h-6 w-6" fill="var(--ink)" />
            {site.shortName}
          </a>
          <ul className="hidden items-center gap-1 font-medium sm:flex">
            {[
              ["À propos", "#services"],
              ["Projets", "#projets"],
              ["Parcours", "#parcours"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="rounded-sm px-3 py-1 hover:bg-sun">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className={`${box} press bg-sun px-4 py-1.5 text-sm font-bold shadow-brutal`}
          >
            Me contacter
          </a>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-8 md:grid-cols-[1.2fr_1fr] md:pt-24">
          <div className="relative">
            <Burst className="animate-wobble absolute -top-14 -left-2 h-16 w-16 sm:-left-10" />
            <p className={`${box} mb-6 inline-block bg-mint px-3 py-1 text-sm font-bold shadow-brutal`}>
              ● Disponible pour un stage / emploi
            </p>
            <h1 className="text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
              {site.hero.before} <span className="inline-block -rotate-6">✍️</span>{" "}
              <span className="relative inline-block">
                <span className="absolute inset-x-0 bottom-1 -z-10 h-[45%] -rotate-1 bg-sun" />
                {site.hero.highlight}
              </span>{" "}
              {site.hero.after}
            </h1>
            <p className="mt-6 max-w-lg text-lg">{site.hero.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projets"
                className={`${box} press rounded-full bg-sky px-6 py-3 font-bold shadow-brutal`}
              >
                Voir mes projets →
              </a>
              <a
                href={site.links.github}
                className={`${box} press rounded-full bg-white px-6 py-3 font-bold shadow-brutal`}
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="relative mx-auto mt-10 w-full max-w-sm md:mt-0">
            <p className="font-hand absolute -top-12 left-2 -rotate-6 text-3xl">c&apos;est moi !</p>
            <CurlyArrow className="absolute -top-10 left-32 h-14 w-20" />
            <SmileyWindow className="w-full" />
            <Sparkle className="animate-wobble absolute -right-4 -bottom-6 h-16 w-16" fill="var(--tomato)" />
            <Burst className="absolute -bottom-4 -left-6 h-12 w-12" fill="var(--sun)" />
          </div>
        </section>

        {/* MARQUEE */}
        <div className="overflow-hidden border-y-[3px] border-ink bg-ink py-4 text-cream">
          <ul className="animate-marquee flex w-max gap-10 text-2xl font-bold whitespace-nowrap">
            {marquee.map((tech, i) => (
              <li key={i} className="flex items-center gap-10" aria-hidden={i >= site.stack.length}>
                {tech}
                <Sparkle className="h-5 w-5" />
              </li>
            ))}
          </ul>
        </div>

        {/* STATS + SERVICES */}
        <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-8">
          <SectionTitle kicker="ce que je fais">Services &amp; chiffres 😉</SectionTitle>

          <div className={`${box} grid grid-cols-2 bg-white shadow-brutal-lg md:grid-cols-4`}>
            {site.stats.map((s, i) => (
              <div
                key={s.label}
                className={`border-ink p-6 ${i % 2 === 0 ? "border-r-[3px]" : "md:border-r-[3px]"} ${
                  i < 2 ? "border-b-[3px] md:border-b-0" : ""
                } last:border-r-0`}
              >
                <p className="text-4xl font-bold">{s.value}</p>
                <p className="mt-1 text-sm font-medium">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {site.services.map((s, i) => (
              <article
                key={s.title}
                className={`${box} ${s.color} p-6 shadow-brutal ${i === 1 ? "md:-rotate-1" : "md:rotate-1"}`}
              >
                <span className={`${box} mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white font-bold`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-2xl font-bold">{s.title}</h3>
                <p className="mt-2">{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PROJETS */}
        <section id="projets" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 sm:px-8">
          <SectionTitle kicker="sélection">Mes projets</SectionTitle>
          <div className="grid gap-8 md:grid-cols-2">
            {site.projects.map((p) => (
              <a
                key={p.title}
                href={p.href}
                className={`${box} press group block bg-white shadow-brutal-lg`}
              >
                <div className={`${p.color} flex aspect-[16/9] items-center justify-center border-b-[3px] border-ink`}>
                  <span className="font-hand text-3xl">[capture du projet]</span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-bold">{p.title}</h3>
                    <span className={`${box} flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sun text-xl transition-transform group-hover:rotate-45`}>
                      ↗
                    </span>
                  </div>
                  <p className="mt-2">{p.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full border-2 border-ink px-3 py-0.5 text-sm font-medium">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* PARCOURS */}
        <section id="parcours" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 sm:px-8">
          <SectionTitle kicker="d'où je viens">Parcours</SectionTitle>
          <ol className="relative space-y-8 border-l-[3px] border-ink pl-8">
            {site.timeline.map((t) => (
              <li key={t.period} className="relative">
                <span className={`${box} absolute top-5 -left-[46px] h-6 w-6 rounded-full bg-bubble`} />
                <div className={`${box} bg-white p-6 shadow-brutal`}>
                  <p className="inline-block bg-ink px-2 py-0.5 text-sm font-bold text-cream">{t.period}</p>
                  <h3 className="mt-3 text-xl font-bold">{t.title}</h3>
                  <p className="font-medium">{t.place}</p>
                  <p className="mt-2">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 sm:px-8">
          <div className={`${box} relative overflow-hidden bg-sun p-8 shadow-brutal-lg sm:p-14`}>
            <Burst className="absolute -top-6 -right-6 h-28 w-28" />
            <Sparkle className="absolute right-24 bottom-6 h-12 w-12" fill="#fff" />
            <p className="font-hand text-3xl -rotate-2 inline-block">on travaille ensemble ?</p>
            <h2 className="mt-2 max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
              Parlons de ton prochain projet.
            </h2>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${site.email}`}
                className={`${box} press rounded-full bg-ink px-6 py-3 font-bold text-cream shadow-[4px_4px_0_0_#fff]`}
              >
                {site.email}
              </a>
              <a href={site.links.linkedin} className={`${box} press rounded-full bg-white px-6 py-3 font-bold shadow-brutal`}>
                LinkedIn
              </a>
              <a href={site.links.github} className={`${box} press rounded-full bg-white px-6 py-3 font-bold shadow-brutal`}>
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-[3px] border-ink bg-white px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-sm font-medium">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>{site.location}</p>
        </div>
      </footer>
    </>
  );
}
