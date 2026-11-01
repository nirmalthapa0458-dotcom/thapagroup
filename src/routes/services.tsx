import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Thapa Group Construction Nepal" },
      { name: "description", content: "Building construction, roads and bridges, civil works, tenders, design, estimation and supervision services in Nepal." },
      { property: "og:title", content: "Construction Services – Thapa Group" },
      { property: "og:description", content: "Every construction service under one company: build, bid, design and supervise." },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything construction, under one roof" text="We either handle the work directly or manage it for you — from tender to handover." />
      <section className="mx-auto max-w-7xl space-y-6 px-6 py-20">
        {services.map((s, i) => (
          <div key={s.title} className="grid items-start gap-6 rounded-md border bg-card p-8 md:grid-cols-[auto_1fr_auto]">
            <div className="flex h-14 w-14 items-center justify-center rounded-md bg-accent"><s.icon className="h-7 w-7 text-primary" /></div>
            <div>
              <p className="text-xs font-bold text-muted-foreground">0{i + 1}</p>
              <h2 className="text-2xl font-bold text-navy">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </div>
            <Link to="/contact" className="btn-primary">Enquire</Link>
          </div>
        ))}
      </section>
    </>
  );
}
