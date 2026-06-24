import React, { useState, useEffect } from "react";
import { hero, plumber, cleaner, electrician, chef } from "./workaImages";

// Worka — Waitlist Landing Page
// Brand: real W logo + orange/navy/green palette (from Worka Brand.dc.html)
// Detailed multi-color illustrated service icons + real brand photos.
//
// Photos live in ./workaImages.js (inlined data URIs, sliced from your composite).
// To swap any photo later, replace the matching export in that file, or set the
// <img src> here to a hosted URL instead.

/* ---------- brand tokens ---------- */
const ORANGE = "#FF7A00";
const NAVY = "#0D1B2A";
const GREEN = "#22C55E";
const BLUE = "#E6F0FF";
const GRAY = "#F3F4F6";
const SLATE = "#5b6b80";
const ORANGE_TINT = "#FFF1E6";
const GREEN_TINT = "#E9FBF0";
const PURPLE_TINT = "#F1ECFF";
const PINK_TINT = "#FFECF3";
const P = "'Poppins', system-ui, sans-serif";

/* ============================================================
   DETAILED, MULTI-COLOR SERVICE ILLUSTRATIONS
   Each is a small scene depicting the actual work.
   ============================================================ */
const Illus = {
  cleaning: (
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
      <rect x="8" y="40" width="48" height="16" rx="4" fill="#FFE2C2" />
      <path d="M14 40c2-8 6-12 12-12s10 4 12 12" stroke={ORANGE} strokeWidth="3" strokeLinecap="round" />
      {/* spray bottle */}
      <rect x="36" y="26" width="14" height="18" rx="3" fill={ORANGE} />
      <rect x="40" y="18" width="6" height="9" rx="2" fill={NAVY} />
      <path d="M40 20h-7l-4-3" stroke={NAVY} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="26" cy="16" r="2" fill={GREEN} />
      <circle cx="20" cy="22" r="1.6" fill={GREEN} />
      <circle cx="31" cy="22" r="1.6" fill={GREEN} />
    </svg>
  ),
  plumbing: (
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
      {/* pipe */}
      <path d="M14 22h18v12H20v18" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
      <rect x="28" y="16" width="10" height="12" rx="2" fill={NAVY} />
      {/* wrench */}
      <path d="M44 26a8 8 0 0 0-10 10l-12 12 6 6 12-12a8 8 0 0 0 10-10l-5 5-6-1-1-6 6-4Z" fill={ORANGE} />
      {/* drips */}
      <path d="M20 40c0 3 3 3 3 0 0-2-1.5-4-1.5-4S20 38 20 40Z" fill="#38bdf8" />
    </svg>
  ),
  electrical: (
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
      <circle cx="32" cy="30" r="20" fill={ORANGE_TINT} />
      <path d="M34 12 20 34h10l-2 18 16-24H32l2-16Z" fill={ORANGE} stroke={NAVY} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 20l4 2M52 20l-4 2M14 44l4-2M50 44l-4-2" stroke={GREEN} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  painting: (
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
      <rect x="10" y="14" width="30" height="14" rx="3" fill={GREEN} />
      <rect x="40" y="18" width="8" height="6" fill={NAVY} />
      <rect x="46" y="16" width="8" height="10" rx="2" fill={NAVY} />
      {/* handle */}
      <path d="M24 28v6c0 2 2 2 2 4v6" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
      {/* paint drips */}
      <path d="M14 28v8c0 3 4 3 4 0v-8M22 28v5c0 3 4 3 4 0v-5M30 28v9c0 3 4 3 4 0v-9" fill="#86efac" />
      <circle cx="26" cy="54" r="3" fill={GREEN} />
    </svg>
  ),
  delivery: (
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
      {/* scooter */}
      <circle cx="18" cy="46" r="7" fill="none" stroke={NAVY} strokeWidth="3" />
      <circle cx="46" cy="46" r="7" fill="none" stroke={NAVY} strokeWidth="3" />
      <path d="M18 46h10l6-14h6" stroke="#7c3aed" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 32l6 14" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
      {/* parcel box */}
      <rect x="30" y="18" width="16" height="14" rx="2" fill={ORANGE} />
      <path d="M30 24h16M38 18v14" stroke="#fff" strokeWidth="2" />
      <path d="M44 26l5-8h6" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
  errands: (
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
      {/* shopping bag */}
      <path d="M16 24h32l-3 28H19l-3-28Z" fill={PINK_TINT} stroke="#db2777" strokeWidth="3" strokeLinejoin="round" />
      <path d="M25 24a7 7 0 0 1 14 0" stroke="#db2777" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 38l3 3 7-7" stroke={GREEN} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  laundry: (
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
      <rect x="12" y="10" width="40" height="44" rx="6" fill={BLUE} stroke={NAVY} strokeWidth="3" />
      <circle cx="32" cy="36" r="13" fill="#fff" stroke="#2563eb" strokeWidth="3" />
      <path d="M24 36a8 8 0 0 1 16 0" stroke="#38bdf8" strokeWidth="3" />
      <circle cx="20" cy="18" r="2.5" fill={ORANGE} />
      <circle cx="28" cy="18" r="2.5" fill={GREEN} />
    </svg>
  ),
  cooking: (
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
      {/* chef hat */}
      <path d="M20 30c-6 0-9-5-6-10s9-4 10 0c2-5 10-5 12 0s9-1 10 4-3 6-8 6" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
      <rect x="20" y="30" width="24" height="8" rx="2" fill={GREEN} />
      {/* pot */}
      <path d="M18 42h28l-2 10H20l-2-10Z" fill={ORANGE} />
      <path d="M16 42h32" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
      <path d="M28 28v-3M32 27v-3M36 28v-3" stroke={ORANGE} strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
};

const SERVICES = [
  { label: "Home Cleaning", desc: "Deep cleans, tidy-ups, move-outs.", tint: ORANGE_TINT, art: Illus.cleaning },
  { label: "Plumbing", desc: "Leaks, fittings, installations.", tint: BLUE, art: Illus.plumbing },
  { label: "Electrical", desc: "Wiring, sockets, repairs.", tint: ORANGE_TINT, art: Illus.electrical },
  { label: "Painting", desc: "Interiors, exteriors, touch-ups.", tint: GREEN_TINT, art: Illus.painting },
  { label: "Delivery", desc: "Parcels, pickups, dispatch.", tint: PURPLE_TINT, art: Illus.delivery },
  { label: "Errands", desc: "Shopping, queues, runs.", tint: PINK_TINT, art: Illus.errands },
  { label: "Laundry", desc: "Wash, iron, fold, pickup.", tint: BLUE, art: Illus.laundry },
  { label: "Cooking", desc: "Meal prep, events, home chefs.", tint: GREEN_TINT, art: Illus.cooking },
];

const STEPS = [
  { n: "1", bg: ORANGE, title: "Tell us what you need", body: "Pick a service and describe the task in seconds — set your location, time, and any details that matter." },
  { n: "2", bg: NAVY, title: "Get matched instantly", body: "We connect you with a verified pro near you, with ratings and job history so you know who's coming." },
  { n: "3", bg: GREEN, title: "Sit back, it's done", body: "Track progress, pay securely in-app, and leave a review — all in one place." },
];

const VALUES = [
  { tint: ORANGE_TINT, stroke: ORANGE, title: "Verified professionals", body: "Every provider is ID-checked and screened before they ever reach you. No strangers, no guesswork.", icon: <><path d="M9 12l2 2 4-4" /><path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6l-8-3Z" /></> },
  { tint: BLUE, stroke: "#2563eb", title: "Fast response", body: "Quick matching and real human support. Get a trusted pro near you in minutes, not days.", icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></> },
  { tint: GREEN_TINT, stroke: GREEN, title: "Trusted service", body: "Reliable workers you can count on, job after job — backed by community ratings and accountability.", icon: <><path d="M20 6 9 17l-5-5" /></> },
  { tint: PURPLE_TINT, stroke: "#7c3aed", title: "Growing community", body: "Every job creates real economic opportunity for local workers across Africa.", icon: <><circle cx="9" cy="7" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5M15 20c0-2 1-3.5 3.5-3.5S22 18 22 20" /></> },
];

const PROS = [
  { name: "Tunde A.", trade: "Plumbing", rating: "4.9", jobs: "230 jobs", tint: BLUE, photo: plumber },
  { name: "Amina B.", trade: "Home Cleaning", rating: "5.0", jobs: "180 jobs", tint: ORANGE_TINT, photo: cleaner },
  { name: "Chidi O.", trade: "Electrical", rating: "4.8", jobs: "150 jobs", tint: GREEN_TINT, photo: electrician },
  { name: "Hauwa M.", trade: "Cooking", rating: "4.9", jobs: "95 jobs", tint: PINK_TINT, photo: chef },
];

const FAQS = [
  { q: "When does Worka launch?", a: "We're onboarding our first wave of verified professionals now and will notify everyone on the waitlist the moment we go live in their city." },
  { q: "Which cities are you starting with?", a: "We're starting in select Nigerian cities and expanding as our verified-pro network grows. Join the waitlist with your city so we know where demand is strongest." },
  { q: "How do you verify professionals?", a: "Every provider goes through ID verification and screening before they can take jobs, and stays accountable through community ratings after each job." },
  { q: "Is it free to join the waitlist?", a: "Completely free. Joining the waitlist simply means you'll be first to know — and first to get matched — when we launch." },
];

export default function WorkaLanding() {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", city: "", role: "Customer" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const scrollTo = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handleSubmit = () => {
    setError("");
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.city.trim()) {
      setError("Please fill in every field so we can reach you at launch.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("That email doesn't look right — mind checking it?");
      return;
    }
    // TODO: replace with Supabase insert into `waitlist`
    setSubmitted(true);
  };

  return (
    <div style={{ background: "#fff", color: NAVY, fontFamily: P }} className="min-h-screen w-full overflow-x-hidden">
      <Fonts />

      {/* NAV */}
      <header className="sticky top-0 z-50" style={{ background: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)", borderBottom: "1px solid #eef1f5" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Wordmark size={30} />
          <nav className="hidden items-center gap-9 md:flex">
            <a onClick={scrollTo("how")} className="cursor-pointer text-[15px] font-medium" style={{ color: "#475569" }}>How it works</a>
            <a onClick={scrollTo("services")} className="cursor-pointer text-[15px] font-medium" style={{ color: "#475569" }}>Services</a>
            <a onClick={scrollTo("why")} className="cursor-pointer text-[15px] font-medium" style={{ color: "#475569" }}>Why Worka</a>
            <a onClick={scrollTo("providers")} className="cursor-pointer text-[15px] font-medium" style={{ color: "#475569" }}>For Providers</a>
            <button onClick={scrollTo("waitlist")} className="rounded-[10px] px-6 py-3 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5" style={{ background: ORANGE }}>
              Join the Waitlist
            </button>
          </nav>
          <button onClick={scrollTo("waitlist")} className="rounded-[10px] px-5 py-2.5 text-sm font-semibold text-white md:hidden" style={{ background: ORANGE }}>Waitlist</button>
        </div>
      </header>

      {/* HERO — split with a real photo slot */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.05fr_1fr] md:py-20">
        <div>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold" style={{ background: BLUE, color: NAVY }}>
            <span style={{ width: 7, height: 7, borderRadius: 50, background: GREEN, display: "inline-block" }} />
            Launching soon · now onboarding verified pros
          </span>
          <h1 className="text-5xl leading-[1.04] md:text-6xl" style={{ fontWeight: 800, letterSpacing: "-0.025em" }}>
            Find trusted help for <span style={{ color: ORANGE }}>every task</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed" style={{ color: SLATE }}>
            From cleaning and repairs to errands and deliveries, Worka connects you with verified local professionals — quickly, reliably, and with accountability built in.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <button onClick={scrollTo("waitlist")} className="rounded-xl px-7 py-4 text-base font-semibold text-white transition-transform hover:-translate-y-0.5" style={{ background: ORANGE, boxShadow: "0 12px 30px -12px rgba(255,122,0,0.6)" }}>
              Join the Waitlist
            </button>
            <button onClick={scrollTo("providers")} className="rounded-xl border px-7 py-4 text-base font-semibold transition-transform hover:-translate-y-0.5" style={{ borderColor: "#d8dfe8", color: NAVY }}>
              Become a provider
            </button>
          </div>
          <div className="mt-9 flex flex-wrap gap-8 text-sm font-medium" style={{ color: "#94a3b8" }}>
            <span><b style={{ color: NAVY, fontWeight: 700 }}>Vetted</b>&nbsp; pros only</span>
            <span><b style={{ color: NAVY, fontWeight: 700 }}>Fast</b>&nbsp; matching</span>
            <span><b style={{ color: NAVY, fontWeight: 700 }}>Secure</b>&nbsp; payment</span>
          </div>
        </div>

        {/* hero photo + floating work-order ticket */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl" style={{ aspectRatio: "4/5", background: NAVY }}>
            <img
              alt="A verified Worka professional at work"
              src={hero}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          {/* floating mini ticket */}
          <div className="absolute -bottom-6 -left-4 w-[78%] md:-left-8">
            <TicketCard compact />
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section style={{ background: NAVY }} className="mt-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-7">
          <span className="text-sm font-semibold" style={{ color: "#aeb9c8" }}>Built for everyday life across Africa</span>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium" style={{ color: "#7e8ca0" }}>
            <span>Homes &amp; renters</span><span>Families</span><span>SMEs &amp; offices</span><span>Estates</span><span>Event organizers</span>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-6xl px-6 py-20">
        <SectionLabel>How it works</SectionLabel>
        <h2 className="mt-4 text-center text-3xl md:text-4xl" style={{ fontWeight: 700, letterSpacing: "-0.01em" }}>As easy as ordering a ride</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-2xl border p-8 text-center" style={{ borderColor: "#eef1f5" }}>
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full text-2xl font-bold text-white" style={{ background: s.bg }}>{s.n}</div>
              <div className="text-lg font-semibold">{s.title}</div>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: SLATE }}>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES — detailed illustrations */}
      <section id="services" className="py-20" style={{ background: GRAY }}>
        <div className="mx-auto max-w-6xl px-6">
          <SectionLabel>Services at launch</SectionLabel>
          <h2 className="mt-4 text-3xl md:text-4xl" style={{ fontWeight: 700, letterSpacing: "-0.01em" }}>Everything you need, one tap away</h2>
          <p className="mt-3 max-w-lg text-lg" style={{ color: SLATE }}>We're starting with the tasks people need most — and adding skilled trades, staffing, and subscriptions as we grow.</p>
          <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-4">
            {SERVICES.map((s) => (
              <div key={s.label} className="group rounded-2xl bg-white p-6 transition-transform hover:-translate-y-1" style={{ border: "1px solid #eef1f5" }}>
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl transition-transform group-hover:scale-105" style={{ background: s.tint }}>
                  {s.art}
                </div>
                <div className="mt-4 text-base font-semibold">{s.label}</div>
                <div className="mt-1 text-[13px] leading-snug" style={{ color: "#94a3b8" }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY WORKA */}
      <section id="why" className="mx-auto max-w-6xl px-6 py-20">
        <SectionLabel>Why Worka</SectionLabel>
        <h2 className="mt-4 text-3xl md:text-4xl" style={{ fontWeight: 700, letterSpacing: "-0.01em" }}>Trusted people. Quality work. Every time.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {VALUES.map((v) => (
            <div key={v.title} className="flex gap-5 rounded-2xl border p-7" style={{ borderColor: "#eef1f5" }}>
              <IconChip tint={v.tint} stroke={v.stroke}>{v.icon}</IconChip>
              <div>
                <div className="text-xl font-bold">{v.title}</div>
                <p className="mt-2 text-[15px] leading-relaxed" style={{ color: SLATE }}>{v.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MEET THE PROS — photo band */}
      <section className="py-20" style={{ background: GRAY }}>
        <div className="mx-auto max-w-6xl px-6">
          <SectionLabel>Meet the pros</SectionLabel>
          <h2 className="mt-4 text-3xl md:text-4xl" style={{ fontWeight: 700, letterSpacing: "-0.01em" }}>Real, verified people near you</h2>
          <p className="mt-3 max-w-lg text-lg" style={{ color: SLATE }}>A glimpse of the kind of trusted professionals joining Worka. Each one is ID-verified and community-rated.</p>
          <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-4">
            {PROS.map((pro) => (
              <div key={pro.name} className="overflow-hidden rounded-2xl bg-white" style={{ border: "1px solid #eef1f5" }}>
                <div className="relative" style={{ aspectRatio: "1/1", background: pro.tint }}>
                  <img
                    alt={`${pro.name}, ${pro.trade} professional`}
                    src={pro.photo}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <span className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold text-white" style={{ background: "rgba(13,27,42,0.85)" }}>★ {pro.rating}</span>
                </div>
                <div className="p-4">
                  <div className="text-[15px] font-bold">{pro.name}</div>
                  <div className="text-[13px]" style={{ color: ORANGE, fontWeight: 600 }}>{pro.trade}</div>
                  <div className="mt-1 text-[12px]" style={{ color: "#94a3b8" }}>{pro.jobs} completed</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOR PROVIDERS */}
      <section id="providers" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-center gap-10 rounded-3xl p-10 md:grid-cols-[1.3fr_1fr] md:p-14" style={{ background: NAVY }}>
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: ORANGE }}>For service providers</span>
            <h2 className="mt-3 text-4xl text-white md:text-5xl" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
              Looking for more <span style={{ color: ORANGE }}>jobs?</span>
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed" style={{ color: "#aeb9c8" }}>
              Join Worka and connect with customers actively seeking your skills. Build a reputation, get steady work, and grow your income.
            </p>
            <ul className="mt-6 space-y-2.5">
              {["Access more jobs near you", "Build a public rating and reputation", "Get paid securely, on time"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15px]" style={{ color: "#dbe2ec" }}>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ background: GREEN }}>✓</span>{t}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:text-right">
            <button onClick={scrollTo("waitlist")} className="rounded-xl px-7 py-4 text-base font-semibold text-white transition-transform hover:-translate-y-0.5" style={{ background: ORANGE }}>
              Join as a professional
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <SectionLabel center>Questions</SectionLabel>
        <h2 className="mt-4 text-center text-3xl md:text-4xl" style={{ fontWeight: 700, letterSpacing: "-0.01em" }}>Good to know</h2>
        <div className="mt-10 space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q} className="rounded-2xl border" style={{ borderColor: "#eef1f5" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                <span className="text-base font-semibold">{f.q}</span>
                <span className="text-xl" style={{ color: ORANGE, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform .2s" }}>+</span>
              </button>
              {openFaq === i && <p className="px-6 pb-5 text-[15px] leading-relaxed" style={{ color: SLATE }}>{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* WAITLIST */}
      <section id="waitlist" className="mx-auto max-w-2xl px-6 pb-20">
        <div className="text-center">
          <SectionLabel center>Waitlist</SectionLabel>
          <h2 className="mt-4 text-4xl md:text-5xl" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>Be first to know.</h2>
          <p className="mx-auto mt-3 max-w-md text-lg" style={{ color: SLATE }}>Join the waitlist and we'll notify you the moment Worka launches in your city.</p>
        </div>

        {submitted ? (
          <div className="mt-10 rounded-3xl border p-10 text-center" style={{ borderColor: "#eef1f5" }}>
            <div style={{ display: "inline-flex" }}><WMark size={56} bg={GREEN} /></div>
            <h3 className="mt-5 text-2xl font-bold">You're on the list, {form.fullName.split(" ")[0]}.</h3>
            <p className="mt-2" style={{ color: SLATE }}>We'll reach out at <strong style={{ color: NAVY }}>{form.email}</strong> as soon as Worka goes live in {form.city}.</p>
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border p-6 md:p-9" style={{ borderColor: "#eef1f5", boxShadow: "0 24px 60px -30px rgba(13,27,42,0.25)" }}>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name" value={form.fullName} onChange={update("fullName")} placeholder="Amara Okeke" />
              <Field label="Email" type="email" value={form.email} onChange={update("email")} placeholder="amara@email.com" />
              <Field label="Phone number" value={form.phone} onChange={update("phone")} placeholder="+234 800 000 0000" />
              <Field label="City" value={form.city} onChange={update("city")} placeholder="Yola" />
            </div>
            <div className="mt-5">
              <span className="mb-2 block text-sm font-semibold">I'm joining as a…</span>
              <div className="grid grid-cols-2 gap-3">
                {["Customer", "Professional"].map((r) => (
                  <button key={r} onClick={() => setForm((f) => ({ ...f, role: r }))} className="rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors"
                    style={form.role === r ? { background: NAVY, color: "#fff" } : { background: GRAY, color: NAVY }}>{r}</button>
                ))}
              </div>
            </div>
            {error && <p className="mt-4 text-sm font-medium" style={{ color: ORANGE }}>{error}</p>}
            <button onClick={handleSubmit} className="mt-6 w-full rounded-xl py-4 text-base font-bold text-white transition-transform hover:-translate-y-0.5"
              style={{ background: ORANGE, boxShadow: "0 14px 34px -14px rgba(255,122,0,0.7)" }}>Join the Waitlist</button>
            <p className="mt-3 text-center text-xs" style={{ color: "#94a3b8" }}>Free to join · no spam · unsubscribe anytime</p>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer style={{ background: NAVY }}>
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <Wordmark size={26} dark />
              <p className="mt-3 max-w-xs text-sm leading-relaxed" style={{ color: "#7e8ca0" }}>Work Made Simple. Connecting people with trusted professionals for everyday tasks and services across Africa.</p>
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Company</div>
              <div className="mt-3 flex flex-col gap-2 text-sm" style={{ color: "#aeb9c8" }}>
                <a href="#how" className="hover:text-white">How it works</a>
                <a href="#services" className="hover:text-white">Services</a>
                <a href="#providers" className="hover:text-white">For providers</a>
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Connect</div>
              <div className="mt-3 flex gap-2.5">
                {["X", "LinkedIn", "Instagram", "Facebook"].map((s) => (
                  <a key={s} href="#" className="rounded-full px-3 py-1.5 text-xs font-semibold text-white transition-colors" style={{ border: "1px solid rgba(255,255,255,0.22)" }}>{s}</a>
                ))}
              </div>
              <a href="mailto:hello@worka.africa" className="mt-4 block text-sm" style={{ color: "#aeb9c8" }}>hello@worka.africa</a>
            </div>
          </div>
          <div className="mt-10 border-t pt-6 text-[13px]" style={{ borderColor: "rgba(255,255,255,0.1)", color: "#5b6b80" }}>© {new Date().getFullYear()} Worka · Work Made Simple.</div>
        </div>
      </footer>
    </div>
  );
}

/* ---------- brand logo ---------- */
function WMark({ size = 34, stroke = ORANGE, dot = ORANGE, bg }) {
  const svg = (
    <svg viewBox="0 0 100 100" width={bg ? size * 0.62 : size} height={bg ? size * 0.62 : size} style={{ display: "block" }}>
      <path d="M14 27 L33 77 L50 46 L67 77 L86 27" fill="none" stroke={bg ? "#fff" : stroke} strokeWidth="13.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="50" cy="22.5" r="9.5" fill={bg ? "#fff" : dot} />
    </svg>
  );
  if (bg) return <span style={{ width: size, height: size, borderRadius: size * 0.26, background: bg, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{svg}</span>;
  return svg;
}

function Wordmark({ size = 30, dark = false }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "flex-end" }}>
      <span style={{ marginRight: -size * 0.06 }}><WMark size={size * 1.12} /></span>
      <span style={{ fontFamily: P, fontWeight: 800, fontSize: size, lineHeight: 0.8, letterSpacing: "-0.03em", color: dark ? "#fff" : NAVY }}>orka</span>
    </span>
  );
}

function SectionLabel({ children, center }) {
  return (
    <div className={center ? "flex justify-center" : ""}>
      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: ORANGE }}>
        <span style={{ width: 22, height: 2, background: ORANGE, display: "inline-block" }} />{children}
      </span>
    </div>
  );
}

function IconChip({ tint, stroke, children }) {
  return (
    <div className="flex items-center justify-center rounded-xl" style={{ width: 46, height: 46, background: tint, flexShrink: 0 }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder}
        className="w-full rounded-xl px-4 py-3 text-base outline-none transition-shadow focus:ring-2"
        style={{ background: GRAY, border: "1px solid #eef1f5", color: NAVY }} />
    </label>
  );
}

/* ---------- signature element: animated work-order ticket ---------- */
function TicketCard({ compact }) {
  const [stage, setStage] = useState(0);
  const stages = ["Requested", "Matched", "Done"];
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setStage(2); return; }
    const t = setInterval(() => setStage((s) => (s + 1) % 3), 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="rounded-2xl bg-white p-5" style={{ border: "1px solid #eef1f5", boxShadow: "0 24px 50px -20px rgba(13,27,42,0.4)" }}>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "#94a3b8" }}>Work order</span>
        <span className="text-[11px] font-bold" style={{ color: ORANGE }}>#WK-2049</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: BLUE }}>
          <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
            <rect x="12" y="10" width="40" height="44" rx="6" fill="#fff" stroke={NAVY} strokeWidth="3" />
            <circle cx="32" cy="36" r="13" fill="#fff" stroke="#2563eb" strokeWidth="3" />
            <path d="M24 36a8 8 0 0 1 16 0" stroke="#38bdf8" strokeWidth="3" />
          </svg>
        </div>
        <div>
          <div className="text-[15px] font-bold">Laundry pickup</div>
          <div className="text-[13px]" style={{ color: SLATE }}>Karewa, Adamawa · today, 4pm</div>
        </div>
      </div>
      <div className="my-4 border-t border-dashed" style={{ borderColor: "#d8dfe8" }} />
      <div className="flex items-center justify-between">
        {stages.map((label, i) => (
          <div key={label} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold transition-all"
              style={i <= stage ? { background: ORANGE, color: "#fff" } : { background: GRAY, color: "#94a3b8" }}>
              {i < stage ? "✓" : i + 1}
            </div>
            <span className="text-[10px] font-semibold transition-colors" style={{ color: i <= stage ? NAVY : "#94a3b8" }}>{label}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg px-3 py-2.5 text-[12px] font-medium" style={{ background: GRAY, color: NAVY }}>
        {stage === 0 && "Finding a verified pro near you…"}
        {stage === 1 && "Matched with Tunde · ★ 4.9 · 230 jobs"}
        {stage === 2 && "Done & paid securely. Leave a review →"}
      </div>
    </div>
  );
}

function Fonts() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; scroll-behavior: auto !important; } }
      input::placeholder { color: #94a3b8; }
      input:focus { --tw-ring-color: rgba(255,122,0,0.4); }
    `}</style>
  );
}
