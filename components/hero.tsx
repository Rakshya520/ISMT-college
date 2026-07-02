import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = ["Accredited programs", "Industry-experienced faculty", "95% graduate employment"]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary-foreground">
            Admissions Open 2026
          </span>
          <h1 className="font-heading text-4xl font-bold leading-tight text-balance md:text-5xl lg:text-6xl">
            Shape your future at ISMT College
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-primary-foreground/80 text-pretty">
            A community dedicated to academic excellence, practical skills, and lifelong success. Discover
            undergraduate and postgraduate programs designed for the real world.
          </p>

          <ul className="flex flex-col gap-2.5">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-primary-foreground/90">
                <CheckCircle2 className="size-5 text-accent" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<a href="#admissions" />}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Apply Now
              <ArrowRight className="size-4" />
            </Button>
            <Button
              nativeButton={false}
              render={<a href="#programs" />}
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              Explore Programs
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-xl border border-primary-foreground/10 shadow-2xl">
            <img
              src="/images/campus-hero.png"
              alt="ISMT College campus building with students walking along a tree-lined path"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
