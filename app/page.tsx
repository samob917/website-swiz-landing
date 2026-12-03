import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, CalendarCheck, Check, MessagesSquare, PlayCircle, Quote, RefreshCw } from "lucide-react"
import LogoCarousel from "@/components/logo-carousel"
import { Reveal } from "@/components/reveal"
import { SchedulePreview } from "@/components/home/schedule-preview"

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

const steps = [
  {
    icon: MessagesSquare,
    title: "Tell us how your schedules work",
    body: "One call with our team. Share your rules, requests and last year's schedule, in whatever form they live today: a spreadsheet, a PDF or a page of notes.",
  },
  {
    icon: CalendarCheck,
    title: "We build the whole schedule",
    body: "Our team builds it to every rule, request and coverage need your program has, and hands it back in the format you already use.",
  },
  {
    icon: RefreshCw,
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

export default function HomePage() {
  const [featured, ...others] = testimonials.map((t, i) => ({ ...t, index: i, logo: testimonialLogos[i] }))

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="hero-background relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32">
        <div aria-hidden className="hero-grid" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8">
          <div className="text-center lg:text-left">
            <a
              href="https://www.ycombinator.com"
              target="_blank"
              rel="noopener noreferrer"
              className="fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-1 pr-3.5 text-xs font-medium text-white/80 backdrop-blur transition hover:border-white/30 hover:text-white sm:text-sm"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F26522] text-[11px] font-bold leading-none text-white" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
                Y
              </span>
              Backed by Y Combinator
            </a>

            <h1 className="fade-up mt-6 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl" style={{ animationDelay: "80ms" }}>
              Never schedule
              <br />
              <span className="text-gradient-gold">again.</span>
            </h1>

            <p className="fade-up mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg lg:mx-0" style={{ animationDelay: "160ms" }}>
              We build your <span className="font-medium text-white">call, clinic and block schedules</span> for you. GME programs and provider groups send us their rules and get back a finished schedule, saving hundreds of hours a year.
            </p>

            <div className="fade-up mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start" style={{ animationDelay: "240ms" }}>
              <Link
                href="/book"
                className="btn-gold group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-gray-950 sm:w-auto sm:text-base"
              >
                Schedule a call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/demo"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10 sm:w-auto sm:text-base"
              >
                <PlayCircle className="h-4 w-4 text-yellow-400" />
                Watch the demo
              </Link>
            </div>

            <div className="fade-up mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/50 sm:text-sm lg:justify-start" style={{ animationDelay: "320ms" }}>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-yellow-400" /> Serving 30+ departments</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-yellow-400" /> Built by a dedicated team</span>
            </div>
          </div>

          <div className="fade-up px-2 sm:px-6 lg:px-0" style={{ animationDelay: "200ms" }}>
            <SchedulePreview />
          </div>
        </div>
      </section>

      {/* ───────────────────────── Logos ───────────────────────── */}
      <section className="border-b border-gray-100 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
            Trusted by programs at leading medical institutions
          </p>
          <LogoCarousel />
        </div>
      </section>

      {/* ───────────────────────── How it works ───────────────────────── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title mt-3">We build schedules for you.</h2>
            <p className="mt-4 text-base leading-relaxed text-gray-500 sm:text-lg">
              Not another tool to learn. A team that takes the whole job off your plate and sends it back finished.
            </p>
          </Reveal>

          <div className="relative mt-14 grid gap-5 md:grid-cols-3">
            <div aria-hidden className="absolute left-[16%] right-[16%] top-9 hidden h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent md:block" />
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 120} className="relative rounded-2xl border border-gray-100 bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)]">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gray-950 text-yellow-400 shadow-lg shadow-gray-900/20">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">Step {i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-gray-900">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-gray-500">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Schedule types ───────────────────────── */}
      <section className="bg-gray-50/70 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="eyebrow">What we build</p>
              <h2 className="section-title mt-3">Every schedule your program runs.</h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-gray-500">
              Block, call and clinic, built together so they fit. Plus whatever else your department needs.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {scheduleTypes.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <Link href={t.href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/70 bg-white transition hover:-translate-y-1 hover:border-gray-300 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.2)]">
                  <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-b from-gray-50 to-white p-4">
                    <Image src={t.img} alt="" width={360} height={240} className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold tracking-tight text-gray-900">{t.name}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-gray-500">{t.body}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900">
                      Learn more
                      <ArrowRight className="h-4 w-4 text-yellow-500 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Results ───────────────────────── */}
      <section className="hero-background relative overflow-hidden py-20 sm:py-24">
        <div aria-hidden className="hero-grid opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="px-3 text-center lg:border-l lg:border-white/10 lg:first:border-l-0">
                <p className="text-gradient-gold text-5xl font-semibold tracking-tight sm:text-6xl">{s.value}</p>
                <p className="mx-auto mt-3 max-w-[12rem] text-sm leading-snug text-white/60">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Testimonials ───────────────────────── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Customers</p>
            <h2 className="section-title mt-3">Programs that stopped scheduling.</h2>
          </Reveal>

          {/* Featured */}
          <Reveal className="mt-14">
            <Link
              href={`/customers?t=${featured.index}#testimonial`}
              className="group relative block overflow-hidden rounded-3xl bg-gray-950 p-8 text-white sm:p-12 lg:p-14"
            >
              <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-yellow-400/20 blur-3xl" />
              <Quote className="h-9 w-9 text-yellow-400" />
              <blockquote className="relative mt-6 text-lg font-medium leading-relaxed tracking-tight text-white/90 sm:text-2xl sm:leading-[1.5]">
                {featured.quote}
              </blockquote>
              <div className="relative mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white ring-1 ring-white/15">
                    {featured.initials}
                  </div>
                  <div>
                    <p className="font-semibold">{featured.author}</p>
                    <p className="text-sm text-white/50">{featured.role}</p>
                  </div>
                </div>
                <div className="rounded-xl bg-white px-4 py-2.5">
                  <Image src={featured.logo.src} alt={featured.logo.alt} width={180} height={62} className="h-9 w-auto" />
                </div>
              </div>
            </Link>
          </Reveal>

          {/* The rest */}
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {others.map((t, i) => (
              <Reveal key={t.author} delay={i * 100}>
                <Link
                  href={`/customers?t=${t.index}#testimonial`}
                  className="group flex h-full flex-col rounded-2xl border border-gray-200/70 bg-white p-7 transition hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.18)]"
                >
                  <div className="flex h-10 items-center">
                    <Image src={t.logo.src} alt={t.logo.alt} width={160} height={80} className="max-h-10 w-auto object-contain" />
                  </div>
                  <blockquote className="mt-6 line-clamp-6 flex-1 text-[15px] leading-relaxed text-gray-600">
                    &ldquo;{t.quote.replace(/\n+/g, " ")}&rdquo;
                  </blockquote>
                  <div className="mt-6 border-t border-gray-100 pt-5">
                    <p className="text-sm font-semibold text-gray-900">{t.author}</p>
                    <p className="mt-0.5 text-xs leading-snug text-gray-400">{t.role}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900">
                    Read the full story
                    <ArrowRight className="h-4 w-4 text-yellow-500 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Specialties ───────────────────────── */}
      <section className="border-t border-gray-100 bg-gray-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow">Specialties</p>
            <h2 className="section-title mt-3">Serving any specialty.</h2>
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
                  className="group inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-900 hover:text-gray-900"
                >
                  {s.name}
                  <ArrowUpRight className="h-3.5 w-3.5 text-gray-300 transition group-hover:text-yellow-500" />
                </Link>
              ) : (
                <span key={s.name} className="inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700">
                  {s.name}
                </span>
              ),
            )}
            <span className="inline-flex items-center rounded-full border border-dashed border-gray-300 px-4 py-2 text-sm font-medium italic text-gray-400">
              &amp; many others
            </span>
          </Reveal>
        </div>
      </section>
    </>
  )
}
