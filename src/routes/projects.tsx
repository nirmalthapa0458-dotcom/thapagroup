import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site";
import { projects } from "@/lib/content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | Thapa Group Construction Nepal" },
      { name: "description", content: "Selected building, bridge and infrastructure projects by Thapa Group Multipurpose Company." },
      { property: "og:title", content: "Projects – Thapa Group" },
      { property: "og:description", content: "See the buildings, roads and bridges we have delivered across Nepal." },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <>
      <PageHero eyebrow="Projects" title="Our work across Nepal" text="A selection of construction and infrastructure projects. (Sample entries shown — real projects coming soon.)" />
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="overflow-hidden rounded-md border bg-card">
            <img src={p.img} alt={p.title} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full object-cover" />
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">{p.cat}</span>
              <h2 className="mt-1 text-lg font-bold text-navy">{p.title}</h2>
              <p className="text-sm text-muted-foreground">{p.place}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
