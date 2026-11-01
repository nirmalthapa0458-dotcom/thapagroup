import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, InquiryForm, PageHero, WHATSAPP } from "@/components/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Thapa Group Multipurpose Company" },
      { name: "description", content: "Call 9749284810 or visit us at Chandragiri-12, Balambu for construction and tender consultations." },
      { property: "og:title", content: "Contact Thapa Group" },
      { property: "og:description", content: "Get in touch for construction projects and tender consultations in Nepal." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const items = [
    { icon: Phone, label: "Phone", value: COMPANY.phone, href: `tel:${COMPANY.phoneIntl}` },
    { icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { icon: MapPin, label: "Office", value: COMPANY.address },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's discuss your project" text="Call, message or send an inquiry — we respond to every project and tender request." />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
        <div className="space-y-4">
          {items.map((i) => (
            <div key={i.label} className="flex items-center gap-4 rounded-md border bg-card p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-accent"><i.icon className="h-6 w-6 text-primary" /></div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{i.label}</p>
                {i.href ? <a href={i.href} className="font-semibold text-navy hover:text-primary">{i.value}</a> : <p className="font-semibold text-navy">{i.value}</p>}
              </div>
            </div>
          ))}
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-primary w-full">Chat on WhatsApp</a>
          <iframe title="Office location" className="h-64 w-full rounded-md border" loading="lazy" src="https://www.google.com/maps?q=Balambu,Chandragiri,Kathmandu&output=embed" />
        </div>
        <InquiryForm kind="Project" />
      </section>
    </>
  );
}
