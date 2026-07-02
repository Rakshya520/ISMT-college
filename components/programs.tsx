import { ArrowUpRight, Briefcase, Code, LineChart, Palette, Cpu, HeartPulse } from "lucide-react"

const programs = [
  {
    icon: Briefcase,
    title: "Business Administration",
    level: "Undergraduate & Postgraduate",
    description: "Develop leadership, strategy, and management skills for a global business career.",
  },
  {
    icon: Code,
    title: "Computing & IT",
    level: "Undergraduate",
    description: "Master software development, networks, and systems with hands-on projects.",
  },
  {
    icon: LineChart,
    title: "Finance & Accounting",
    level: "Undergraduate & Postgraduate",
    description: "Build expertise in financial analysis, accounting, and investment management.",
  },
  {
    icon: Cpu,
    title: "Data Science & AI",
    level: "Postgraduate",
    description: "Turn data into insight with machine learning, analytics, and visualization.",
  },
  {
    icon: Palette,
    title: "Design & Media",
    level: "Undergraduate",
    description: "Explore visual communication, digital media, and creative technologies.",
  },
  {
    icon: HeartPulse,
    title: "Health & Social Care",
    level: "Undergraduate",
    description: "Prepare for a meaningful career supporting individuals and communities.",
  },
]

export function Programs() {
  return (
    <section id="programs" className="bg-secondary py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent-foreground">
            Academic Programs
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-foreground text-balance md:text-4xl">
            Find the program that fits your goals
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            Choose from a wide range of accredited undergraduate and postgraduate courses across in-demand fields.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <a
              key={program.title}
              href="#admissions"
              className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <program.icon className="size-6" />
                </span>
                <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {program.level}
                </span>
                <h3 className="mt-1 font-heading text-xl font-bold text-foreground">{program.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{program.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
