import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Clock, Users, Award } from "lucide-react";
import building from "@/assets/project-building.jpg";
import { COMPANY, PageHero, SectionTitle } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Thapa Group Multipurpose Company" },
      { name: "description", content: "Learn about Thapa Group, a Nepal-based construction and tender management company in Chandragiri-12, Balambu." },
      { property: "og:title", content: "About Thapa Group" },
      { property: "og:description", content: "A registered Nepali construction company focused on quality, safety and on-time delivery." },
    ],
  }),
  component: About,
});

const values = [
  { icon: ShieldCheck, t: "Quality & Safety", d: "Work done to standards with safety on every site." },
  { icon: Clock, t: "On-time Delivery", d: "Clear planning and schedules that are respected." },
  { icon: Users, t: "Skilled Team", d: "Engineers, supervisors and experienced workforce." },
  { icon: Award, t: "Transparency", d: "Honest estimates and proper documentation." },
];

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="A construction partner you can rely on" text="Thapa Group Multipurpose Company is a registered company based in Chandragiri-12, Balambu, serving clients across Nepal." />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <img src={building} alt="Completed building" loading="lazy" width={1024} height={768} className="rounded-md shadow-md" />
        <div>
          <SectionTitle eyebrow="Who we are" title="Construction, tenders and everything in between" />
          <p className="mt-5 text-muted-foreground">We take on construction projects of all kinds — buildings, roads, bridges and public civil works — and support clients through government and private tender processes. When we don't execute a job directly, we coordinate the right resources and manage it end to end.</p>
          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-md border bg-card p-4"><dt className="text-muted-foreground">PAN No.</dt><dd className="font-bold text-navy">{COMPANY.pan}</dd></div>
            <div className="rounded-md border bg-card p-4"><dt className="text-muted-foreground">Fiscal Year</dt><dd className="font-bold text-navy">2026/027</dd></div>
          </dl>
        </div>
      </section>
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Our values" title="How we work" />
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {values.map((v) => (
              <div key={v.t} className="rounded-md bg-card p-6 shadow-sm">
                <v.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-4 font-bold text-navy">{v.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
