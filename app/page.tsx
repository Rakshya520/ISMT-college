import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { About } from "@/components/about"
import { Programs } from "@/components/programs"
import { CampusLife } from "@/components/campus-life"
import { Admissions } from "@/components/admissions"
import { Contact } from "@/components/contact"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Stats />
        <About />
        <Programs />
        <CampusLife />
        <Admissions />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
