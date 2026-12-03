import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Check, PlayCircle } from "lucide-react"
import LogoCarousel from "@/components/logo-carousel"
import { Reveal } from "@/components/reveal"

const testimonials = [
  {
    quote: "Scheduling Wizard has transformed the way we approach our scheduling process. What was once a very time-consuming and labor-intensive effort has become a much more efficient and manageable process. It has made a tremendous difference in how we allocate our time and resources, giving our chief residents valuable time back to focus their attention on what matters most: supporting our residents and, ultimately, the patients they care for. The impact has gone well beyond improving our scheduling process, and we couldn't be happier with the partnership.",
    author: "Harvey Contreras",
    role: "Senior Management Analyst, UT Southwestern Medical Center",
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

// Neutral on purpose: describes how software works, never names or knocks anyone.
const comparison = [
  { them: "A new tool your team has to learn", us: "A call with our team to walk through how your schedules work" },
  { them: "Your team sets up every rule and request", us: "We take your rules in whatever form they live today" },
  { them: "Your team builds the schedule and fixes what breaks", us: "You review a finished schedule, in the format you already use" },
  { them: "Mid-year changes land back on your desk", us: "Leave, swaps and new rotations, we handle them through the year" },
]

const steps = [
  {
    title: "Tell us how your schedules work",
    body: "One call with our team. Share your rules, requests and last year's schedule, in whatever form they live today: a spreadsheet, a PDF or a page of notes.",
  },
  {
    title: "We build the whole schedule",
    body: "Our team builds it to every rule, request and coverage need your program has, and hands it back in the format you already use.",
  },
  {
    title: "You review, we revise",
    body: "Send us changes and we turn new versions around quickly. When the year shifts, with leave, swaps or a new rotation, we handle that too.",
  },
]

const scheduleTypes = [
  {
    name: "Block schedules",
    body: "Rotations for the whole academic year, balanced across every resident and class.",
    href: "/uses/block-schedule-software",
    img: "/micro-ui/block-scheduling.svg",
  },
  {
    name: "Call schedules",
    body: "Daily, night, weekend and holiday call, shared out evenly and within duty hours.",
    href: "/uses/on-call-scheduling-software",
    img: "/micro-ui/call-scheduling.svg",
  },
  {
    name: "Clinic schedules",
    body: "Continuity clinic and outpatient sessions that fit around rotations and call.",
    href: "/uses/residency-scheduling-software",
    img: "/micro-ui/clinic-scheduling.svg",
  },
]

const stats = [
  { value: "100s", label: "of hours saved for programs each year" },
  { value: "95%+", label: "less time spent on scheduling" },
  { value: "30+", label: "departments served" },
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
      <section className="hero-background relative flex min-h-[100svh] flex-col overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />
        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pt-28 pb-12 text-center sm:px-6 lg:px-8">
          <Image src="/emblem.png" alt="" width={171} height={356} priority className="fade-up emblem-glow mb-8 h-20 w-auto sm:h-24" />
          <a
            href="https://www.ycombinator.com"
            target="_blank"
            rel="noopener noreferrer"
            className="fade-up inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-xs font-medium text-white/70 transition hover:border-white/25 hover:text-white sm:text-[13px]"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#F26522] text-[11px] font-bold leading-none text-white" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
              Y
            </span>
            Backed by Y Combinator
          </a>

          <h1 className="fade-up mt-7 text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-7xl lg:text-[6.5rem]" style={{ animationDelay: "80ms" }}>
            Never schedule <span className="text-gradient-gold">again.</span>
          </h1>

          <p className="fade-up mx-auto mt-7 max-w-[38rem] text-base leading-relaxed text-white/60 sm:text-lg" style={{ animationDelay: "160ms" }}>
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
            <Link
              href="/demo"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-7 py-3.5 text-[15px] font-semibold text-white transition hover:border-white/25 hover:bg-white/[0.08] sm:w-auto"
            >
              <PlayCircle className="h-4 w-4 text-yellow-400" />
              Watch the demo
            </Link>
          </div>
        </div>

        {/* Client logos in white along the bottom of the first screen. */}
        <div className="fade-up relative z-10 mx-auto w-full max-w-6xl px-5 pb-10 sm:px-6 sm:pb-14 lg:px-8" style={{ animationDelay: "360ms" }}>
          <p className="text-center text-[11px] font-medium uppercase tracking-[0.2em] text-white/35">
            Serving 30+ departments, including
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
                className="max-h-8 opacity-60 brightness-0 invert transition-opacity duration-300 hover:opacity-100 sm:max-h-none"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Logos ───────────────────────── */}
      <section className="border-b border-line bg-ivory py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
            Trusted by programs at leading medical institutions
          </p>
          <LogoCarousel />
        </div>
      </section>

      {/* ───────────────────────── The difference ───────────────────────── */}
      <section className="hero-background relative overflow-hidden py-24 sm:py-32">
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow on-dark">The difference</p>
            <h2 className="mt-4 text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl">
              Not software. <span className="text-gradient-gold">Your schedule, built for you.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
              Most options hand your team a tool. We hand you the finished schedule.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            <Reveal className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/40">Scheduling software</p>
              <ul className="mt-8 space-y-5">
                {comparison.map((row) => (
                  <li key={row.them} className="flex items-start gap-4 text-[15px] leading-relaxed text-white/50 sm:text-base">
                    <span aria-hidden className="mt-[0.7rem] h-px w-4 shrink-0 bg-white/25" />
                    {row.them}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120} className="relative overflow-hidden rounded-2xl border border-yellow-500/40 bg-gradient-to-b from-yellow-500/[0.09] to-yellow-500/[0.02] p-8 shadow-[0_0_80px_-20px_rgba(217,184,104,0.35)] sm:p-10">
              <Image src="/emblem.png" alt="" width={171} height={356} aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-44 w-auto opacity-[0.08]" />
              <p className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.18em] text-yellow-400">
                <Image src="/emblem.png" alt="" width={171} height={356} className="h-6 w-auto" />
                Scheduling Wizard
              </p>
              <ul className="mt-8 space-y-5">
                {comparison.map((row) => (
                  <li key={row.us} className="flex items-start gap-4 text-[15px] leading-relaxed text-white sm:text-base">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-yellow-400" strokeWidth={3} />
                    {row.us}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────── How it works ───────────────────────── */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title mt-4">We build schedules for you.</h2>
            <p className="mt-5 text-base leading-relaxed text-gray-500 sm:text-lg">
              Not another tool to learn. A team that takes the whole job off your plate and sends it back finished.
            </p>
          </Reveal>

          <ol className="relative mt-20 grid gap-14 md:grid-cols-3 md:gap-10">
            {/* The line that joins the three steps */}
            <li aria-hidden className="pointer-events-none absolute left-[calc(16.66%)] right-[calc(16.66%)] top-6 hidden h-px bg-gradient-to-r from-yellow-500/0 via-yellow-500/60 to-yellow-500/0 md:block" ></li>
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 140} className="relative text-center">
                <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 text-sm font-semibold text-yellow-400 ring-8 ring-ivory">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-7 text-xl font-semibold tracking-tight text-navy-950">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-gray-500">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────────────────── Schedule types ───────────────────────── */}
      <section className="border-t border-line bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What we build</p>
            <h2 className="section-title mt-4">Every schedule your program runs.</h2>
            <p className="mt-5 text-base leading-relaxed text-gray-500 sm:text-lg">
              Block, call and clinic, built together so they fit. Plus whatever else your department needs.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {scheduleTypes.map((t, i) => (
              <Reveal key={t.name} delay={i * 110}>
                <Link href={t.href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-yellow-500/50 hover:shadow-[0_30px_60px_-30px_rgba(15,22,40,0.25)]">
                  <div className="relative m-2 flex h-60 items-center justify-center overflow-hidden rounded-xl bg-ivory">
                    <Image src={t.img} alt="" width={360} height={240} className="h-[88%] w-[88%] object-contain drop-shadow-[0_12px_24px_rgba(15,22,40,0.10)] transition duration-500 group-hover:scale-[1.04]" />
                  </div>
                  <div className="flex flex-1 flex-col px-6 pb-7 pt-5">
                    <h3 className="text-xl font-semibold tracking-tight text-navy-950">{t.name}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-gray-500">{t.body}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950">
                      Learn more
                      <ArrowRight className="h-4 w-4 text-yellow-600 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Results ───────────────────────── */}
      <section className="hero-background relative overflow-hidden py-24 sm:py-28">
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4 lg:gap-x-10">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="border-t border-white/10 pt-6">
                <span aria-hidden className="block h-px w-10 -translate-y-6 bg-yellow-500" />
                <p className="text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
                  {s.value.replace(/[+%s]+$/, "")}
                  <span className="text-yellow-500">{s.value.match(/[+%s]+$/)?.[0]}</span>
                </p>
                <p className="mt-3 max-w-[13rem] text-sm leading-snug text-white/50">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Testimonials ───────────────────────── */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Customers</p>
            <h2 className="section-title mt-4">Programs that stopped scheduling.</h2>
          </Reveal>

          {/* Featured */}
          <Reveal className="mt-16">
            <Link
              href={`/customers?t=${featured.index}#testimonial`}
              className="group block overflow-hidden rounded-2xl border border-line bg-white p-8 transition duration-300 hover:border-yellow-500/50 sm:p-12 lg:px-16 lg:py-14"
            >
              <svg aria-hidden viewBox="0 0 32 24" className="h-6 w-8 text-yellow-500" fill="currentColor"><path d="M0 24V14.4C0 6.24 4.32 1.44 12.96 0l1.44 3.36C9.6 4.56 7.2 7.2 6.72 10.8H12V24H0zm18 0V14.4C18 6.24 22.32 1.44 30.96 0l1.44 3.36c-4.8 1.2-7.2 3.84-7.68 7.44H30V24H18z"/></svg>
              <blockquote className="mt-7 max-w-4xl text-xl font-medium leading-[1.5] tracking-[-0.015em] text-navy-950 sm:text-[1.65rem] sm:leading-[1.45]">
                {featured.quote}
              </blockquote>
              <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                  <Image src={featured.logo.src} alt={featured.logo.alt} width={180} height={62} className="h-10 w-auto" />
                  <span aria-hidden className="hidden h-10 w-px bg-line sm:block" />
                  <div>
                    <p className="font-semibold text-navy-950">{featured.author}</p>
                    <p className="text-sm text-gray-500">{featured.role}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950">
                  Read the full story
                  <ArrowRight className="h-4 w-4 text-yellow-600 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* The rest */}
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {others.map((t, i) => (
              <Reveal key={t.author} delay={i * 100}>
                <Link
                  href={`/customers?t=${t.index}#testimonial`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-yellow-500/50 hover:shadow-[0_30px_60px_-30px_rgba(15,22,40,0.25)]"
                >
                  <svg aria-hidden viewBox="0 0 32 24" className="h-4 w-5 text-yellow-500" fill="currentColor"><path d="M0 24V14.4C0 6.24 4.32 1.44 12.96 0l1.44 3.36C9.6 4.56 7.2 7.2 6.72 10.8H12V24H0zm18 0V14.4C18 6.24 22.32 1.44 30.96 0l1.44 3.36c-4.8 1.2-7.2 3.84-7.68 7.44H30V24H18z"/></svg>
                  <blockquote className="mt-5 line-clamp-6 flex-1 text-[15px] leading-relaxed text-gray-600">
                    {t.quote.replace(/\n+/g, " ")}
                  </blockquote>
                  <div className="mt-7 flex items-end justify-between gap-4 border-t border-line pt-5">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-navy-950">{t.author}</p>
                      <p className="mt-0.5 text-xs leading-snug text-gray-500">{t.role}</p>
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
      <section className="border-t border-line bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow">Specialties</p>
            <h2 className="section-title mt-4">Serving any specialty.</h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-gray-500 sm:text-base">
              Residencies, fellowships, attending groups and private practices. If it has a schedule, we can build it.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-10 flex flex-wrap justify-center gap-2.5">
            {specialties.map((s) =>
              s.slug ? (
                <Link
                  key={s.name}
                  href={`/uses/${s.slug}`}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-navy-950 transition hover:border-yellow-500"
                >
                  {s.name}
                  <ArrowUpRight className="h-3.5 w-3.5 text-gray-300 transition group-hover:text-yellow-500" />
                </Link>
              ) : (
                <span key={s.name} className="inline-flex items-center rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-navy-950">
                  {s.name}
                </span>
              ),
            )}
            <span className="inline-flex items-center rounded-full border border-dashed border-line px-4 py-2 text-sm font-medium italic text-gray-400">
              &amp; many others
            </span>
          </Reveal>
        </div>
      </section>
    </>
  )
}
