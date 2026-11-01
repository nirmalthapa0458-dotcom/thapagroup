import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { z } from "zod";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/tgmc-logo.png.asset.json";

export const COMPANY = {
  name: "Thapa Group Multipurpose Company",
  short: "Thapa Group",
  address: "Chandragiri-12, Balambu, Kathmandu, Nepal",
  phone: "9749284810",
  phoneIntl: "+9779749284810",
  email: "thapagroup67@gmail.com",
  pan: "619871646",
};
export const WHATSAPP = "https://wa.me/9779749284810";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/tenders", label: "Tenders" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
      <div className="hidden bg-navy text-navy-foreground md:block">
        <div className="mx-auto flex max-w-7xl justify-between px-6 py-2 text-xs">
          <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />{COMPANY.address}</span>
          <span className="flex gap-6">
            <a href={`tel:${COMPANY.phoneIntl}`} className="flex items-center gap-2 hover:text-primary"><Phone className="h-3.5 w-3.5" />{COMPANY.phone}</a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-primary"><Mail className="h-3.5 w-3.5" />{COMPANY.email}</a>
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo.url} alt="Thapa Group logo" className="h-12 w-12 object-contain" />
          <div className="leading-tight">
            <div className="font-display text-lg font-extrabold text-navy">THAPA GROUP</div>
            <div className="text-[10px] font-semibold tracking-[0.2em] text-muted-foreground">MULTIPURPOSE COMPANY</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="text-sm font-medium text-foreground/80 hover:text-primary" activeProps={{ className: "text-primary" }}>{n.label}</Link>
          ))}
          <a href={`tel:${COMPANY.phoneIntl}`} className="btn-primary">Call Now</a>
        </nav>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t px-6 py-4 lg:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 font-medium">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="stripe-accent h-2" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo.url} alt="" className="h-12 w-12 rounded-full bg-card object-contain" />
            <div className="font-display text-lg font-extrabold">THAPA GROUP</div>
          </div>
          <p className="mt-4 text-sm text-steel">Construction, civil works and tender management across Nepal.</p>
          <p className="mt-2 text-xs text-steel">PAN: {COMPANY.pan}</p>
        </div>
        <div>
          <h4 className="font-semibold">Pages</h4>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-steel">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-primary">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="space-y-3 text-sm text-steel">
          <h4 className="font-semibold text-navy-foreground">Contact</h4>
          <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" />{COMPANY.address}</p>
          <a href={`tel:${COMPANY.phoneIntl}`} className="flex gap-2 hover:text-primary"><Phone className="h-4 w-4" />{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`} className="flex gap-2 hover:text-primary"><Mail className="h-4 w-4" />{COMPANY.email}</a>
        </div>
      </div>
      <div className="border-t border-steel/20 py-5 text-center text-xs text-steel">© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-steel">{text}</p>
      </div>
      <div className="stripe-accent absolute bottom-0 h-1.5 w-full" />
    </section>
  );
}

export function SectionTitle({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold text-navy md:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-muted-foreground">{children}</p>}
    </div>
  );
}

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  type: z.string().trim().min(1).max(60),
  message: z.string().trim().min(1, "Please describe your project").max(1000),
});

export function InquiryForm({ kind = "Project" }: { kind?: "Project" | "Tender" }) {
  const types = kind === "Tender"
    ? ["Government tender", "Private tender", "Bid documentation", "Contract management"]
    : ["Building construction", "Road / bridge works", "Civil & infrastructure", "Design & estimation", "Supervision / consultancy", "Other"];
  const [error, setError] = useState("");
  return (
    <form
      className="space-y-4 rounded-md border bg-card p-6 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(e.currentTarget));
        const r = schema.safeParse(fd);
        if (!r.success) return setError(r.error.issues[0]?.message ?? "Please check the form");
        setError("");
        const text = `${kind} inquiry – Thapa Group\nName: ${r.data.name}\nPhone: ${r.data.phone}\nType: ${r.data.type}\n\n${r.data.message}`;
        window.open(`${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
      }}
    >
      <h3 className="text-xl font-bold text-navy">{kind} Inquiry</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" placeholder="Full name" maxLength={100} className="field" />
        <input name="phone" placeholder="Phone number" maxLength={20} className="field" />
      </div>
      <select name="type" className="field">{types.map((t) => <option key={t}>{t}</option>)}</select>
      <textarea name="message" rows={5} maxLength={1000} placeholder={kind === "Tender" ? "Tender name, office, deadline and scope…" : "Location, size and details of your project…"} className="field" />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <button type="submit" className="btn-primary w-full">Send via WhatsApp</button>
      <p className="text-xs text-muted-foreground">Or call us directly at {COMPANY.phone}.</p>
    </form>
  );
}
