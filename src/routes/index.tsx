import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import hero from "@/assets/hero-construction.jpg";
import { COMPANY, SectionTitle, WHATSAPP } from "@/components/site";
import { services, projects } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thapa Group | Construction & Tender Company in Nepal" },
      { name: "description", content: "Thapa Group Multipurpose Company – building construction, roads, bridges, civil works and tender management across Nepal." },
      { property: "og:title", content: "Thapa Group | Construction & Tenders in Nepal" },
      { property: "og:description", content: "Trusted construction, civil works and tender management based in Chandragiri-12, Balambu." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative min-h-[620px] overflow-hidden">
        <img src={hero} alt="Construction site in Kathmandu" width={1600} height={912} className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-6 py-28 text-navy-foreground">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Construction · Tenders · Infrastructure</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[1.05] md:text-6xl">Building Nepal's future, one project at a time.</h1>
          <p className="mt-6 max-w-xl text-lg text-steel">From buildings and roads to bridges and government tenders — Thapa Group handles every stage of construction with quality and accountability.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">Get a Free Consultation <ArrowRight className="h-4 w-4" /></Link>
            <a href={`tel:${COMPANY.phoneIntl}`} className="btn-outline-light"><Phone className="h-4 w-4" /> {COMPANY.phone}</a>
          </div>
        </div>
      </section>

      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
          {["Buildings", "Roads & Bridges", "Govt. & Private Tenders", "Design & Supervision"].map((t) => (
            <div key={t} className="flex items-center gap-2 text-sm font-semibold"><CheckCircle2 className="h-5 w-5 text-primary" />{t}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow="What we do" title="Complete construction solutions">Whether we build it ourselves or manage it for you, every construction need is covered under one company.</SectionTitle>
        <div className="mt-12 grid gap-px overflow-hidden rounded-md border bg-border md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group bg-card p-8 transition-colors hover:bg-accent">
              <s.icon className="h-9 w-9 text-primary" />
              <h3 className="mt-5 text-lg font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
        <Link to="/services" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary">All services <ArrowRight className="h-4 w-4" /></Link>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Our work" title="Featured projects" />
            <Link to="/projects" className="inline-flex items-center gap-2 font-semibold text-primary">View all <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {projects.map((p) => (
              <article key={p.title} className="overflow-hidden rounded-md bg-card shadow-sm">
                <img src={p.img} alt={p.title} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full object-cover" />
                <div className="p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">{p.cat}</span>
                  <h3 className="mt-1 font-bold text-navy">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.place}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-10 rounded-md bg-navy p-10 text-navy-foreground md:grid-cols-[1fr_auto] md:p-14">
          <div>
            <h2 className="text-3xl font-extrabold">Have a project or tender in mind?</h2>
            <p className="mt-3 text-steel">Talk to our team today for estimates, tender support or site consultation.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-primary">Message on WhatsApp</a>
            <Link to="/tenders" className="btn-outline-light">Tender Services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
