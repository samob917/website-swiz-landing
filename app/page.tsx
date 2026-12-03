import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import LogoCarousel from "@/components/logo-carousel"
import { Reveal } from "@/components/reveal"
import { TypedAgain } from "@/components/home/typed-again"
import { Owl } from "@/components/home/owl"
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

const scheduleTypes = [
  { name: "Block", href: "/uses/block-schedule-software" },
  { name: "Daily Call", href: "/uses/on-call-scheduling-software" },
  { name: "Clinic", href: "/uses/residency-scheduling-software" },
]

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
  { name: "Fellowships", slug: "fellowship-scheduling-software" },
  { name: "Attending groups", slug: "attending-physician-scheduling-software" },
  { name: "Private practices", slug: "private-practice-physician-scheduling" },
]

// White versions of a few client logos for the first screen. Only current,
// signed clients; Johns Hopkins stays off for that reason.
const heroLogos = [
  { src: "/logos/ut-southwestern.png", alt: "UT Southwestern Medical Center", w: 145, h: 50 },
  { src: "/logos/mass-general-brigham.png", alt: "Mass General Brigham", w: 88, h: 44 },
  { src: "/logos/usc-la-general.png", alt: "USC LA General Medical Center", w: 195, h: 40 },
  { src: "/logos/hca-healthcare.png", alt: "HCA Healthcare", w: 86, h: 40 },
  { src: "/logos/yale-medicine.png", alt: "Yale Medicine", w: 163, h: 26 },
]

export default function HomePage() {
  const [featured, ...others] = testimonials.map((t, i) => ({ ...t, index: i, logo: testimonialLogos[i] }))

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="hero-background hero-home relative flex min-h-[100svh] flex-col overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-yellow-500/25" />
        <div className="fade-up absolute right-[4%] top-[50%] z-20 hidden xl:block 2xl:right-[8%]" style={{ animationDelay: "1.4s" }}>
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

          <h1 className="mt-8 text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:whitespace-nowrap lg:text-[4.75rem]" style={{ animationDelay: "80ms" }}>
            <span className="word-rise" style={{ animationDelay: "60ms" }}>Never</span>{" "}<span className="word-rise" style={{ animationDelay: "180ms" }}>Schedule</span>{" "}<TypedAgain />
          </h1>

          <p className="fade-up mx-auto mt-7 max-w-[38rem] text-lg leading-relaxed text-white/80 sm:text-xl" style={{ animationDelay: "160ms" }}>
            We build your <span className="text-white">call, clinic and block schedules</span> for you. GME programs and provider groups send us their rules and get back a finished schedule, saving hundreds of hours a year.
          </p>

          <div className="fade-up mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row" style={{ animationDelay: "240ms" }}>
            <Link
              href="/book"
              className="btn-gold group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold text-navy-950 sm:w-auto"
            >
              Schedule a call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Client logos in white along the bottom of the first screen. */}
        <div className="fade-up relative z-10 mx-auto w-full max-w-6xl px-5 pb-10 sm:px-6 sm:pb-14 lg:px-8" style={{ animationDelay: "360ms" }}>
          <p className="text-center text-[13px] font-medium uppercase tracking-[0.16em] text-white/60">
            Serving 35+ departments, including
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
            {heroLogos.map((l) => (
              <Image
                key={l.src}
                src={l.src}
                alt={l.alt}
                width={l.w}
                height={l.h}
                style={{ height: l.h, width: "auto" }}
                className="max-h-8 opacity-85 brightness-0 invert transition-opacity duration-300 hover:opacity-100 sm:max-h-none"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Logos ───────────────────────── */}
      <section className="border-b border-line bg-ivory py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="mb-10 text-center text-[13px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Trusted by programs at leading medical institutions
          </p>
          <LogoCarousel />
        </div>
      </section>

      {/* ───────────────────────── What we build ───────────────────────── */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow">What we build</p>
            <h2 className="section-title mt-4">Building every schedule as an outsourced service.</h2>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-slate-600">
              Equitable schedules built to your program&apos;s rules, delivered in the format you already use.
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {scheduleTypes.map((t) => (
              <Link
                key={t.name}
                href={t.href}
                className="card-link group flex items-center justify-between gap-3 rounded-2xl border border-line bg-white px-5 py-5 text-left sm:px-6 sm:py-6"
              >
                <span className="text-lg font-semibold tracking-tight text-navy-950 sm:text-xl">{t.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-yellow-600 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ))}
            <span className="flex items-center rounded-2xl border border-dashed border-line px-5 py-5 text-left text-lg font-medium italic text-slate-500 sm:px-6 sm:py-6 sm:text-xl">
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

      {/* ───────────────────────── Testimonials ───────────────────────── */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Customers</p>
            <h2 className="section-title mt-4">Programs that stopped scheduling.</h2>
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
    </>
  )
}
