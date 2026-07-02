import { GraduationCap } from "lucide-react"

const columns = [
  {
    title: "Programs",
    links: ["Business Administration", "Computing & IT", "Finance & Accounting", "Data Science & AI"],
  },
  {
    title: "College",
    links: ["About Us", "Faculty", "Campus Life", "News & Events"],
  },
  {
    title: "Admissions",
    links: ["How to Apply", "Tuition & Fees", "Scholarships", "International Students"],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <GraduationCap className="size-5" />
              </span>
              <span className="font-heading text-lg font-bold">ISMT College</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-background/70">
              Learn Today, Lead Tomorrow. Empowering students with world-class education and career-ready skills for
              over two decades.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold">{column.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-background/70 transition-colors hover:text-background">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/15 pt-6 sm:flex-row">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} ISMT College. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-background/60 transition-colors hover:text-background">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-background/60 transition-colors hover:text-background">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
