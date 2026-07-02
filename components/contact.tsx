"use client"

import type React from "react"
import { useState } from "react"
import { Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

const details = [
  { icon: MapPin, label: "Visit Us", value: "123 University Avenue, Kathmandu, Nepal" },
  { icon: Phone, label: "Call Us", value: "+977 1 234 5678" },
  { icon: Mail, label: "Email Us", value: "admissions@ismtcollege.edu" },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-secondary py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent-foreground">
              Get in Touch
            </span>
            <h2 className="font-heading text-3xl font-bold text-foreground text-balance md:text-4xl">
              Ready to take the next step?
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              Request more information, book a campus visit, or ask our friendly admissions team a question. We would
              love to hear from you.
            </p>

            <div className="mt-2 flex flex-col gap-5">
              {details.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <item.icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 md:p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 py-10 text-center">
                <h3 className="font-heading text-2xl font-bold text-foreground">Thank you!</h3>
                <p className="text-muted-foreground">
                  Your enquiry has been received. Our admissions team will be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="firstName" className="text-sm font-medium text-foreground">
                      First name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      required
                      className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-ring/50 focus:ring-2"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lastName" className="text-sm font-medium text-foreground">
                      Last name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      required
                      className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-ring/50 focus:ring-2"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-ring/50 focus:ring-2"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="program" className="text-sm font-medium text-foreground">
                    Program of interest
                  </label>
                  <input
                    id="program"
                    name="program"
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-ring/50 focus:ring-2"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-ring/50 focus:ring-2"
                  />
                </div>
                <Button type="submit" size="lg" className="mt-2">
                  Send Enquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
