import { createFileRoute } from "@tanstack/react-router";
import { Monitor, Wifi, Briefcase, Printer, Globe, MessageCircle, Mail, MapPin, Check, ArrowRight } from "lucide-react";
import logo from "@/assets/bluepeak_logo.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BluePeak Solutions | IT & Digital Services" },
      { name: "description", content: "Computer support, Wi-Fi and networking, business websites, printing and document services." },
      { property: "og:title", content: "BluePeak Solutions | Technology Made Accessible" },
      { property: "og:description", content: "Computer support, networking, websites and printing services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA1 = "https://wa.me/263717678562";
const WA2 = "https://wa.me/263776840680";
const EMAIL = "infobluepeaksolutions@proton.me";

const services = [
  { icon: Monitor, title: "Computer & IT Support", items: ["Windows installation and setup", "Troubleshooting and maintenance", "Software installation and configuration", "Microsoft Office installation and setup", "Performance optimisation", "Antivirus and security checks", "Printer installation and configuration", "Formatting and driver installation", "File backup and data transfer", "Basic computer lessons for beginners"] },
  { icon: Wifi, title: "Internet & Networking", items: ["Wi-Fi router installation and configuration", "Wi-Fi password changes and security setup", "Home and office network troubleshooting", "Ethernet cable termination (RJ45)", "LAN cable installation", "Network printer configuration", "Internet connectivity troubleshooting", "Basic network setup for small offices"] },
  { icon: Briefcase, title: "Business & Digital Services", items: ["Business website design and development", "Website updates and maintenance", "Business email setup", "Google Business Profile setup", "Digital business cards", "QR code creation", "WhatsApp Business setup and catalogues", "Social media business page setup", "Flyers, posters and adverts", "Online registration assistance"] },
  { icon: Printer, title: "Printing & Documents", items: ["CV typing, formatting and printing", "Document typing and formatting", "Scanning and printing", "PDF conversion, merging and splitting", "Online application assistance", "Email creation and assistance", "Basic spreadsheet creation"] },
  { icon: Globe, title: "Website Support for Businesses", items: ["Website maintenance and content updates", "Website troubleshooting", "Domain registration assistance", "Hosting assistance", "Website backups", "Contact form setup", "Google Maps integration", "Security and SSL configuration"] },
];

const audiences = ["Individuals", "Students", "Small businesses", "Lodges", "Schools", "Shops"];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6 sm:py-5">
          <a href="#top" className="flex items-center gap-3">
            <img src={logo.url} alt="BluePeak Solutions logo" className="h-10 w-10 rounded-lg ring-1 ring-silver/30" />
            <span className="font-display text-lg font-bold text-silver-soft">BluePeak<span className="hidden font-medium text-silver sm:inline"> Solutions</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-silver md:flex">
            <a href="#services" className="hover:text-silver-soft">Services</a>
            <a href="#who" className="hover:text-silver-soft">Who we help</a>
            <a href="#contact" className="hover:text-silver-soft">Contact</a>
          </nav>
          <a href={WA1} target="_blank" rel="noreferrer" className="shrink-0 rounded-full bg-silver-shine px-4 py-2 text-sm font-semibold text-navy-deep shadow-sm">WhatsApp us</a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden bg-navy-glow pt-28 pb-20 md:pt-40 md:pb-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-silver/25 px-3 py-1 text-xs font-semibold tracking-widest text-silver uppercase">
              <MapPin className="h-3.5 w-3.5" /> Serving clients across Zimbabwe
            </p>
            <h1 className="font-display text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-silver-soft sm:text-6xl lg:text-7xl">
              Technology <span className="text-silver-shine">made accessible.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-silver sm:text-lg">
              Whether you're an individual, student or small business, we're here to help. Computer repairs, Wi-Fi, websites and printing, all in one place.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={WA1} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-silver-shine px-6 py-3 font-semibold text-navy-deep shadow-lg">
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-silver/40 px-6 py-3 font-semibold text-silver-soft hover:bg-silver-soft/10">
                See services <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[16rem] sm:max-w-sm">
            <div className="absolute -inset-6 rounded-[2rem] bg-silver/10 blur-2xl" />
            <img src={logo.url} alt="" fetchPriority="high" className="relative aspect-square w-full rounded-[2rem] shadow-2xl ring-1 ring-silver/20" />
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-24">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">What we do</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Five ways we keep you connected and working.</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-5 md:mt-14 md:gap-6">
          {services.map((s) => (
            <article key={s.title} className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-glow text-silver-soft"><s.icon className="h-6 w-6" /></span>
                <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              </div>
              <ul className="mt-6 space-y-2.5">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-[15px] text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="who" className="border-y border-border bg-silver-soft">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-6 md:py-20">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Who we help</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {audiences.map((a) => (
              <span key={a} className="rounded-full border border-border bg-card px-4 py-2 text-sm sm:px-5 sm:py-2.5 sm:text-base font-display font-semibold text-navy shadow-xs">{a}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="overflow-hidden rounded-3xl bg-navy-glow p-6 sm:p-10 md:p-16">
          <h2 className="font-display text-3xl font-bold tracking-tight text-silver-soft sm:text-4xl md:text-5xl">Need a hand with tech?</h2>
          <p className="mt-4 max-w-xl text-lg text-silver">Send us a message and tell us what you need. We'll get back to you quickly.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ContactCard href={WA1} icon={MessageCircle} label="WhatsApp" value="+263 71 767 8562" />
            <ContactCard href={WA2} icon={MessageCircle} label="WhatsApp" value="+263 77 684 0680" />
            <ContactCard href={`mailto:${EMAIL}`} icon={Mail} label="Email" value={EMAIL} />
          </div>
          <p className="mt-8 flex items-center gap-2 text-silver"><MapPin className="h-4 w-4" /> Serving clients across Zimbabwe</p>
        </div>
      </section>

      <footer className="bg-navy-deep text-silver">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo.url} alt="" loading="lazy" className="h-11 w-11 rounded-lg ring-1 ring-silver/30" />
              <span className="font-display text-lg font-bold text-silver-soft">BluePeak Solutions</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">Technology made accessible for individuals, students and small businesses.</p>
          </div>
          <FooterCol title="Services" links={services.map((s) => ({ label: s.title, href: "#services" }))} />
          <FooterCol title="Company" links={[{ label: "Who we help", href: "#who" }, { label: "Contact", href: "#contact" }, { label: "Back to top", href: "#top" }]} />
          <div>
            <h3 className="font-display text-sm font-semibold tracking-widest text-silver-soft uppercase">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href={WA1} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-silver-soft"><MessageCircle className="h-4 w-4 shrink-0" />+263 71 767 8562</a></li>
              <li><a href={WA2} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-silver-soft"><MessageCircle className="h-4 w-4 shrink-0" />+263 77 684 0680</a></li>
              <li><a href={`mailto:${EMAIL}`} className="flex items-center gap-2 break-all hover:text-silver-soft"><Mail className="h-4 w-4 shrink-0" />{EMAIL}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-silver/15">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:justify-between sm:px-6">
            <span>© {new Date().getFullYear()} BluePeak Solutions. All rights reserved.</span>
            <span>Technology Made Accessible</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ContactCard({ href, icon: Icon, label, value }: { href: string; icon: typeof Mail; label: string; value: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group min-w-0 rounded-2xl border border-silver/20 bg-silver-soft/5 p-6 transition hover:bg-silver-soft/10">
      <Icon className="h-6 w-6 text-silver" />
      <p className="mt-4 text-xs font-semibold tracking-widest text-silver uppercase">{label}</p>
      <p className="mt-1 font-display text-sm font-semibold break-all text-silver-soft sm:text-base lg:text-[15px]">{value}</p>
    </a>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold tracking-widest text-silver-soft uppercase">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.label}><a href={l.href} className="hover:text-silver-soft">{l.label}</a></li>
        ))}
      </ul>
    </div>
  );
}
