import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const steps = [
  { number: "01", title: "Choose Your Program", description: "Browse our courses and find the right fit for your goals." },
  { number: "02", title: "Submit Application", description: "Complete the online application form with your details." },
  { number: "03", title: "Interview & Review", description: "Meet our admissions team and submit required documents." },
  { number: "04", title: "Enroll & Begin", description: "Receive your offer, confirm your place, and start learning." },
]

export function Admissions() {
  return (
    <section id="admissions" className="bg-primary py-20 text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">Admissions</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl">
            Your journey starts in four simple steps
          </h2>
          <p className="mt-4 leading-relaxed text-primary-foreground/80 text-pretty">
            Applying to ISMT College is straightforward. Our admissions team is here to guide you at every stage.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col gap-3 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6"
            >
              <span className="font-heading text-3xl font-bold text-accent">{step.number}</span>
              <h3 className="font-semibold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-primary-foreground/75">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            nativeButton={false}
            render={<a href="#contact" />}
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Start Your Application
            <ArrowRight className="size-4" />
          </Button>
          <Button
            nativeButton={false}
            render={<a href="#contact" />}
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            Book a Campus Tour
          </Button>
        </div>
      </div>
    </section>
  )
}
