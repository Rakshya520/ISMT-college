import { Building2, Library, Trophy, Users2 } from "lucide-react"

const items = [
  {
    icon: Library,
    title: "Modern Library",
    description: "Extensive physical and digital resources with dedicated study spaces.",
  },
  {
    icon: Building2,
    title: "Smart Campus",
    description: "State-of-the-art classrooms, labs, and technology throughout campus.",
  },
  {
    icon: Users2,
    title: "Student Clubs",
    description: "Dozens of societies and clubs to build friendships and leadership.",
  },
  {
    icon: Trophy,
    title: "Sports & Events",
    description: "Competitive sports, cultural festivals, and year-round activities.",
  },
]

export function CampusLife() {
  return (
    <section id="campus" className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 flex flex-col gap-6 lg:order-1">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent-foreground">
              Campus Life
            </span>
            <h2 className="font-heading text-3xl font-bold text-foreground text-balance md:text-4xl">
              More than a classroom experience
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              At ISMT College, learning happens everywhere. Our vibrant campus community offers the facilities,
              support, and activities to help you grow academically, socially, and personally.
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              {items.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <item.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 overflow-hidden rounded-xl border border-border lg:order-2">
            <img
              src="/images/library.png"
              alt="Modern library interior at ISMT College with students studying"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
