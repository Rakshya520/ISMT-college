const stats = [
  { value: "20+", label: "Years of Excellence" },
  { value: "12,000+", label: "Graduates Worldwide" },
  { value: "40+", label: "Academic Programs" },
  { value: "95%", label: "Employment Rate" },
]

export function Stats() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <span className="font-heading text-3xl font-bold text-primary md:text-4xl">{stat.value}</span>
            <span className="mt-1 text-sm text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
