import { Award, BookOpen, Globe, Users } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Accredited Excellence",
    description: "Internationally recognized programs delivered to the highest academic standards.",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Learn from experienced educators and industry professionals who mentor your growth.",
  },
  {
    icon: Globe,
    title: "Global Pathways",
    description: "Progression routes and partnerships with leading universities around the world.",
  },
  {
    icon: BookOpen,
    title: "Career-Focused",
    description: "Practical, skills-based learning that prepares you for a competitive job market.",
  },
]

export function About() {
  return (
    <section id="about" className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-xl border border-border">
            <img
              src="/images/students.png"
              alt="Students collaborating in a bright common area at ISMT College"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-6">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent-foreground">
              Why ISMT College
            </span>
            <h2 className="font-heading text-3xl font-bold text-foreground text-balance md:text-4xl">
              A place where ambition meets opportunity
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              For over two decades, ISMT College has empowered students to reach their full potential. We combine
              rigorous academics with hands-on experience, small class sizes, and a supportive community.
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="flex flex-col gap-3">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                    <feature.icon className="size-5" />
                  </span>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
