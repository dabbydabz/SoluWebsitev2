import { SoluHeader } from "@/components/solu-header"
import { SoluHero } from "@/components/solu-hero"
import { SoluTrack } from "@/components/solu-track"
import { SoluAppShowcase } from "@/components/solu-app-showcase"
import { SoluTestimonials } from "@/components/solu-testimonials"
import { SoluBlogPreview } from "@/components/solu-blog-preview"
import { SoluFAQ } from "@/components/solu-faq"
import { SoluDownload } from "@/components/solu-download"
import { SoluFooter } from "@/components/solu-footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <SoluHeader />
      <SoluHero />
      <SoluTrack />
      <SoluAppShowcase />
      <SoluTestimonials />
      <SoluBlogPreview />
      <SoluFAQ />
      <SoluDownload />
      <SoluFooter />
    </main>
  )
}
