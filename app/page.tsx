import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import LogoCarousel from "@/components/logo-carousel"
import { Reveal } from "@/components/reveal"
import { TypedAgain } from "@/components/home/typed-again"
import { Owl } from "@/components/home/owl"
import { HeroLogos } from "@/components/home/hero-logos"
import { IntroMarker } from "@/components/home/intro-marker"
import { CountUp } from "@/components/home/count-up"

const testimonials = [
  {
    quote: "Scheduling Wizard has transformed the way we approach our scheduling process. What was once a very time-consuming and labor-intensive effort has become a much more efficient and manageable process. It has made a tremendous difference in how we allocate our time and resources, giving our chief residents valuable time back to focus their attention on what matters most: supporting our residents and, ultimately, the patients they care for. The impact has gone well beyond improving our scheduling process, and we couldn't be happier with the partnership.",
    author: "Harvey Contreras",
    role: "Senior Management Analyst, UT Southwestern Internal Medicine",
    initials: "HC",
  },
  {
    quote: "I first came across Scheduling Wizard through an email, and because the founders were from my alma mater, I decided to reach out. Building our residency rotation and call schedule is a complex, time-consuming task every year, with many rules to account for. The Wizards understood those rules quickly and delivered a schedule in the same format we had used in the past. When we needed several revisions, they were responsive and turned around each new version rapidly. They are also incredibly friendly and always happy to talk things through over a virtual meeting. I have nothing but positive things to say about working with them and recommend Scheduling Wizard highly.",
    author: "Judith C. Hagedorn, MD",
    role: "Residency Program Director, University of Washington Urology",
    initials: "JH",
  },
  {
    quote: "This was Mass General Neurology's first year working with Scheduling Wizard. Our schedules are quite complex, and we were initially skeptical but hopeful about Scheduling Wizard's work with us. They completely delivered on their promises, making it a great overall experience. They were extremely responsive and crafted a schedule that met each of our program's specific requests and requirements. They were excellent and I could not recommend them more.",
    author: "Ashwin Amurthur",
    role: "Chief Resident, Mass General Neurology Residency",
    initials: "AA",
  },
  {
    quote: "We used Scheduling Wizard to create our fellowship block schedule for our training program. We provided the team with the vacation requests of our clinical fellows and scheduling requirements for various rotations, and Scheduling Wizard quickly followed up with a couple of clarifying questions. Within such a short time, our yearly block fellowship schedule was complete!\n\nAs a chief fellow, scheduling can be one of the most stressful and time-consuming parts of the role, but Scheduling Wizard made the entire process seamless. I would highly recommend their services to any program looking for a reliable and efficient way to build equitable schedules!",
    author: "Miriam Quinlan",
    role: "Clinical Fellow, Johns Hopkins Neurocritical Care Fellowship",
    initials: "MQ",
  },
]

// Logo for each testimonial, in the same order as the list above and the
// Customers page, so /customers?t=<index> opens the matching story.
const testimonialLogos = [
  { src: "/logos/ut-southwestern.png", alt: "UT Southwestern Medical Center" },
  { src: "/logos/uw-medicine.png", alt: "UW Medicine" },
  { src: "/logos/mass-general-brigham.png", alt: "Mass General Brigham" },
  { src: "/logos/johns-hopkins.png", alt: "Johns Hopkins Medicine" },
]

const scheduleTypes = ["Block", "Daily Call", "Clinic"]

const steps = [
  {
    title: "Send us your rules",
    body: "Rotation requirements, call rules, the ACGME requirements that apply to you, vacation and clinic requests. Written down, or still in last year's chief's head.",
  },
  {
    title: "We build every schedule",
    body: "Our team builds your block, call and clinic schedules so they fit each other and your rules, with nights, weekends and holidays shared fairly.",
  },
  {
    title: "You review and approve",
    body: "The finished schedule arrives in Excel, Google Sheets or a live view we build for you. Want something changed? Tell us and we send a new version.",
  },
]

const audiences = [
  { role: "Chief residents & chief fellows", body: "Lead your residents, not a spreadsheet. Hand us the build and keep the final say.", href: "/uses/chief-resident-scheduling" },
  { role: "Program directors", body: "Fair, consistent schedules every year, with the rules written down when chiefs rotate out.", href: "/uses/gme-scheduling-software" },
  { role: "Program coordinators", body: "Fewer fire drills. When leave or a rotation change hits mid-year, we rebuild around it.", href: "/uses/residency-schedule-mid-year-changes" },
  { role: "Provider groups & practices", body: "Attending call and clinic coverage shared fairly, built to your group's rules.", href: "/uses/attending-physician-scheduling-software" },
]

const faqs = [
  { q: "Do we need to learn new software?", a: "No. You send us your rules and requests, and we send back the finished schedule in Excel, Google Sheets or a live view we build for you. If you already publish schedules in a tool like Amion or QGenda, you can keep doing that." },
  { q: "Which schedules do you build?", a: "Block, call and clinic schedules, plus others such as attending and holiday schedules, for residencies, fellowships, attending groups and private practices." },
  { q: "How do you handle the ACGME rules?", a: "We build the ACGME requirements that apply to your program into the schedule from the start, alongside your program's own rules, and you review everything before it goes live." },
  { q: "What happens when something changes mid-year?", a: "Tell us. Leave, swaps, a new rotation or a change in coverage: we rebuild the schedule around it and send you the new version." },
  { q: "Which specialties do you work with?", a: "Any specialty. We serve 35+ departments across 20+ hospitals and practices, including internal medicine, emergency medicine, surgery, neurology, psychiatry, urology and pediatrics." },
  { q: "How do we get started?", a: "Book a 30-minute call and tell us how your schedules work today. We take it from there." },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const stats = [
  { value: "100s", label: "of hours saved for programs each year" },
  { value: "95%+", label: "less time spent on scheduling" },
  { value: "35+", label: "departments served" },
  { value: "20+", label: "hospitals and practices" },
]

// Where a specialty has its own use-case page, its chip links there.
const specialties = [
  { name: "Internal Medicine", slug: "internal-medicine-residency-scheduling" },
  { name: "Emergency Medicine", slug: "emergency-medicine-scheduling-software" },
  { name: "General Surgery", slug: "surgery-residency-scheduling" },
  { name: "Neurology" },
  { name: "Family Medicine" },
  { name: "Psychiatry" },
  { name: "Urology" },
  { name: "Neurocritical Care" },
  { name: "Pediatrics" },
  { name: "Orthopedic Surgery" },
  { name: "Radiology" },
]

// White versions of a few client logos for the first screen. Only current,
// signed clients; Johns Hopkins stays off for that reason.
const heroLogos = [
  { src: "/logos/ut-southwestern.png", alt: "UT Southwestern Medical Center", w: 145, h: 50 },
  { src: "/logos/mass-general-brigham.png", alt: "Mass General Brigham", w: 88, h: 44 },
  { src: "/logos/usc-la-general.png", alt: "USC LA General Medical Center", w: 195, h: 40 },
  { src: "/logos/ucla-health-white.png", alt: "UCLA Health", w: 140, h: 31 },
  { src: "/logos/yale-medicine.png", alt: "Yale Medicine", w: 163, h: 26 },
]

export default function HomePage() {
  const [featured, ...others] = testimonials.map((t, i) => ({ ...t, index: i, logo: testimonialLogos[i] }))

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="hero-background hero-home relative flex min-h-[100svh] flex-col overflow-hidden">
        <IntroMarker />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-yellow-500/25" />
        <div className="absolute right-[5%] top-[38%] z-20 hidden xl:block 2xl:right-[9%]">
          <Owl />
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pt-28 pb-12 text-center sm:px-6 lg:px-8">
          <a
            href="https://www.ycombinator.com"
            target="_blank"
            rel="noopener noreferrer"
            className="fade-up inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-sm font-medium text-white/85 transition hover:border-white/25 hover:text-white"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#F26522] text-[11px] font-bold leading-none text-white" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
              Y
            </span>
            Backed by Y Combinator
          </a>

          {/* The small line is part of the H1 so the page's main heading says
              what we do in the words people search for. */}
          <h1 className="mt-7">
            <span className="fade-up block text-[12px] font-semibold uppercase tracking-[0.2em] text-yellow-400/90 sm:text-[13px]" style={{ animationDelay: "40ms" }}>
              Residency &amp; physician scheduling, done for you
            </span>
            <span className="mt-4 block text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:whitespace-nowrap lg:text-[4.75rem]">
              <span className="word-rise" style={{ animationDelay: "60ms" }}>Never</span>{" "}<span className="word-rise" style={{ animationDelay: "180ms" }}>Schedule</span>{" "}<TypedAgain />
            </span>
          </h1>

          <p className="fade-up mt-6 text-xl font-medium tracking-[-0.01em] text-white sm:text-2xl" style={{ animationDelay: "140ms" }}>
            Stop building schedules. <span className="text-yellow-400">Just review them.</span>
          </p>

          <p className="fade-up mx-auto mt-4 max-w-[38rem] text-[17px] leading-relaxed text-white/75 sm:text-lg" style={{ animationDelay: "200ms" }}>
            Send us your rules and requests. Our team builds your <span className="text-white">call, clinic and block schedules</span> and sends them back finished, saving GME programs and provider groups hundreds of hours a year.
          </p>

          <div className="fade-up mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row" style={{ animationDelay: "260ms" }}>
            <Link
              id="hero-cta"
              href="/book"
              className="btn-gold group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold text-navy-950 sm:w-auto"
            >
              {/* Google Ads counts clicks on this button by its exact text,
                  "Schedule a call to learn more" (a Tag Manager trigger), so the
                  rest of that phrase is kept for screen readers and the tag. */}
              <span>
                Schedule a call<span className="sr-only"> to learn more</span>
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Client logos in white along the bottom of the first screen. */}
        <div className="fade-up relative z-10 mx-auto w-full max-w-6xl px-5 pb-10 sm:px-6 sm:pb-14 lg:px-8" style={{ animationDelay: "360ms" }}>
          <HeroLogos logos={heroLogos} />
        </div>
      </section>

      {/* ───────────────────────── Logos ───────────────────────── */}
      <section className="border-b border-line bg-ivory py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">The First Effective GME &amp; Physician Scheduling Service</h2>
          <p className="mb-10 mt-4 text-center text-[13px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Trusted by programs at leading medical institutions
          </p>
          <LogoCarousel />
        </div>
      </section>

      {/* ───────────────────────── How it works ───────────────────────── */}
      <section className="border-b border-line bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title mt-4">You review. We build.</h2>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-slate-600">
              Three steps, and only the first and last are yours.
            </p>
          </Reveal>
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map((st, i) => (
              <Reveal key={st.title} delay={i * 100} className="h-full">
                <li className="h-full list-none rounded-2xl border border-line bg-ivory p-7">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-950 text-sm font-semibold text-yellow-400">{i + 1}</span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-navy-950">{st.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{st.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────────────────── What we build ───────────────────────── */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow">What we build</p>
            <h2 className="section-title mt-4">Building Every Schedule as a Service.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-relaxed text-slate-600">
              Equitable schedules built to your rules, delivered in the format you prefer.
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-10 flex flex-wrap justify-center gap-3">
            {scheduleTypes.map((name) => (
              <div
                key={name}
                className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-5 py-3 sm:px-6 sm:py-3.5"
              >
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rotate-45 bg-yellow-500" />
                <span className="text-base font-semibold tracking-tight text-navy-950 sm:text-lg">{name}</span>
              </div>
            ))}
            <span className="flex items-center rounded-xl border border-dashed border-line px-5 py-3 text-base font-medium italic text-slate-500 sm:px-6 sm:py-3.5 sm:text-lg">
              &amp; others
            </span>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── The difference ───────────────────────── */}
      <section className="hero-background relative overflow-hidden py-20 sm:py-24">
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow on-dark">The difference</p>
            <h2 className="mt-4 text-[1.85rem] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[2.5rem]">
              Not software. <span className="text-gradient-gold">A team that builds it for you.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 lg:grid-cols-4">
            {stats.map((st, i) => (
              <Reveal key={st.label} delay={i * 80} className="text-center">
                <p className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-[2.75rem]">
                  <CountUp value={st.value} />
                </p>
                <p className="mx-auto mt-2 max-w-[13rem] text-[15px] leading-snug text-white/75">{st.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Who it's for ───────────────────────── */}
      <section className="border-b border-line bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Who it&apos;s for</p>
            <h2 className="section-title mt-4">Built for whoever owns the schedule.</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a, i) => (
              <Reveal key={a.role} delay={i * 80} className="h-full">
                <Link href={a.href} className="card-link group flex h-full flex-col rounded-2xl border border-line bg-ivory p-6">
                  <h3 className="text-[17px] font-semibold tracking-tight text-navy-950">{a.role}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600">{a.body}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950 transition-colors group-hover:text-yellow-700">
                    <span className="u-draw">Learn more</span>
                    <ArrowRight className="h-4 w-4 text-yellow-600 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Testimonials ───────────────────────── */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Customers</p>
            <h2 className="section-title mt-4">People that stopped scheduling.</h2>
          </Reveal>

          {/* Featured */}
          <Reveal className="mt-12">
            <Link
              href={`/customers?t=${featured.index}#testimonial`}
              className="card-link group block overflow-hidden rounded-2xl border border-line bg-white p-7 sm:p-10 lg:px-12"
            >
              <svg aria-hidden viewBox="0 0 32 24" className="h-6 w-8 text-yellow-500" fill="currentColor"><path d="M0 24V14.4C0 6.24 4.32 1.44 12.96 0l1.44 3.36C9.6 4.56 7.2 7.2 6.72 10.8H12V24H0zm18 0V14.4C18 6.24 22.32 1.44 30.96 0l1.44 3.36c-4.8 1.2-7.2 3.84-7.68 7.44H30V24H18z"/></svg>
              <blockquote className="mt-5 max-w-4xl text-[17px] leading-[1.65] text-navy-950 sm:text-xl sm:leading-[1.6]">
                {featured.quote}
              </blockquote>
              <div className="mt-8 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                  <Image src={featured.logo.src} alt={featured.logo.alt} width={180} height={62} className="h-8 w-auto" />
                  <span aria-hidden className="hidden h-10 w-px bg-line sm:block" />
                  <div>
                    <p className="font-semibold text-navy-950">{featured.author}</p>
                    <p className="text-[15px] text-slate-600">{featured.role}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950 transition-colors group-hover:text-yellow-700">
                  <span className="u-draw">Read the full story</span>
                  <ArrowRight className="h-4 w-4 text-yellow-600 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* The rest */}
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {others.map((t, i) => (
              <Reveal key={t.author} delay={i * 100}>
                <Link
                  href={`/customers?t=${t.index}#testimonial`}
                  className="card-link group flex h-full flex-col rounded-2xl border border-line bg-white p-7"
                >
                  <svg aria-hidden viewBox="0 0 32 24" className="h-4 w-5 text-yellow-500" fill="currentColor"><path d="M0 24V14.4C0 6.24 4.32 1.44 12.96 0l1.44 3.36C9.6 4.56 7.2 7.2 6.72 10.8H12V24H0zm18 0V14.4C18 6.24 22.32 1.44 30.96 0l1.44 3.36c-4.8 1.2-7.2 3.84-7.68 7.44H30V24H18z"/></svg>
                  <blockquote className="mt-4 line-clamp-5 flex-1 text-[15px] leading-relaxed text-slate-700">
                    {t.quote.replace(/\n+/g, " ")}
                  </blockquote>
                  <div className="mt-7 flex items-end justify-between gap-4 border-t border-line pt-5">
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-navy-950">{t.author}</p>
                      <p className="mt-0.5 text-sm leading-snug text-slate-600">{t.role}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-600" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Specialties ───────────────────────── */}
      <section className="border-t border-line bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow">Specialties</p>
            <h2 className="section-title mt-4">Serving any specialty.</h2>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-slate-600">
              Residencies, fellowships, attending groups and private practices. If it has a schedule, we can build it.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-10 flex flex-wrap justify-center gap-2.5">
            {specialties.map((s) =>
              s.slug ? (
                <Link
                  key={s.name}
                  href={`/uses/${s.slug}`}
                  className="chip-link group inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[15px] font-medium text-navy-950"
                >
                  {s.name}
                  <ArrowUpRight className="h-3.5 w-3.5 text-gray-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-yellow-600" />
                </Link>
              ) : (
                <span key={s.name} className="inline-flex items-center rounded-full border border-line bg-white px-4 py-2 text-[15px] font-medium text-navy-950">
                  {s.name}
                </span>
              ),
            )}
            <span className="inline-flex items-center rounded-full border border-dashed border-line px-4 py-2 text-[15px] font-medium italic text-slate-500">
              &amp; many others
            </span>
          </Reveal>
        </div>
      </section>
      {/* ───────────────────────── FAQ ───────────────────────── */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title mt-4">Frequently asked.</h2>
          </Reveal>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-[17px] font-semibold text-navy-950 transition-colors hover:text-yellow-700 [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span aria-hidden className="text-2xl font-light leading-none text-yellow-600 transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 pr-8 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
