import { createFileRoute } from "@tanstack/react-router";
import { InquiryForm, PageHero, SectionTitle } from "@/components/site";

export const Route = createFileRoute("/tenders")({
  head: () => ({
    meta: [
      { title: "Tender Services | Thapa Group Nepal" },
      { name: "description", content: "Government and private tender participation, bid preparation and contract management in Nepal." },
      { property: "og:title", content: "Tender & Contract Services – Thapa Group" },
      { property: "og:description", content: "From bid documents to contract completion — we manage the tender process for you." },
    ],
  }),
  component: Tenders,
});

const steps = [
  ["Tender Search", "Tracking notices from government offices and private clients."],
  ["Bid Preparation", "Documents, BOQ pricing, technical and financial proposals."],
  ["Submission", "Timely submission, including e-bidding where required."],
  ["Contract & Execution", "Agreement, mobilisation, execution and billing."],
  ["Handover", "Completion reports, measurement and final handover."],
];

function Tenders() {
  return (
    <>
      <PageHero eyebrow="Tenders" title="Tender & contract management" text="We participate in government and private tenders and manage contracts from bid to final handover." />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Our process" title="How we handle tenders" />
          <ol className="mt-8 space-y-5">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-navy font-display font-bold text-navy-foreground">{i + 1}</span>
                <div><h3 className="font-bold text-navy">{t}</h3><p className="text-sm text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <InquiryForm kind="Tender" />
      </section>
    </>
  );
}
