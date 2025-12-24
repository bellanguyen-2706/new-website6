import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Building2,
  Globe,
  Heart,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Shield,
  Target,
  Users,
  Briefcase,
  TrendingUp,
  Award,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Every feature we build is designed to help fund managers succeed in their fundraising journey.",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description: "We handle sensitive financial data with the highest standards of security and compliance.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We leverage cutting-edge AI to solve complex problems in new and better ways.",
  },
  {
    icon: Heart,
    title: "Customer Obsession",
    description: "Our customers' success is our success. We listen, adapt, and deliver value.",
  },
]

const stats = [
  { value: "2020", label: "Founded" },
  { value: "150K+", label: "Investor Database" },
  { value: "$1B+", label: "Investment Experience" },
  { value: "$250M+", label: "Successful Outcomes" },
]

const erikExperience = {
  companyBuilder: {
    title: "Company Builder - Multiple Successful Outcomes of $250m+",
    items: [
      "Kaizen Platform – Chief Operating Officer (IPO – $500M+ peak market cap)",
      "Boost Media – VP Business Development (Acquired by AdLabs)",
      "Triad Retail Media – Director of Analytics (Acquired by WPP for $300M+)",
    ],
  },
  investor: {
    title: "Investor - $1B+ in Investment Experience",
    items: [
      "Renn Global – Founder/CEO – $350M+ invested with $15B Japanese JV partner",
      "Old Greenwich Capital – Executive Director – $.5B in annual M&A",
      "Raymond James – Ops Mgr – Top 10 US firm (Welch Financial) – $129M AUM",
      "Wells Fargo Securities – Analyst – Harvard grad top wealth team – $86M AUM",
    ],
  },
  communityBuilder: {
    title: "Community Builder",
    items: [
      "Milken Institute – Young Leaders Circle",
      "Sr Advisor – Concordia",
      "Financial Literacy for Kids Foundation – Former Chairman & co-founder",
      "Mentor to Student Entrepreneurship at Stanford (ASES) program",
    ],
  },
}

const partnerLogos = [
  "Wells Fargo",
  "University of Tampa",
  "Boost",
  "Triad",
  "Raymond James",
  "Kaizen Platform",
]

export default function CompanyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="about" />

      {/* Hero */}
      <section className="relative py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              <Building2 className="w-3 h-3 mr-1.5" />
              About CQ
            </Badge>
            <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-6">
              Building the future of fundraising
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
              We&apos;re on a mission to democratize access to capital markets and help fund managers
              of all sizes raise capital more efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-serif text-4xl sm:text-5xl tracking-tight mb-2">{stat.value}</div>
                <div className="text-sm text-[var(--cq-text-territory)] uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our People Section */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-1 h-12 bg-[var(--cq-button-primary)] mb-6" />
              <h2 className="font-serif text-4xl sm:text-5xl mb-6">Our People</h2>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  CQ is built by a team of financial experts, data scientists, and technologists
                  dedicated to transforming the way investment professionals work.
                </p>
                <p>
                  We bring together decades of experience in asset management, investment
                  banking, and AI-driven analytics to develop a platform that truly meets the
                  needs of modern capital markets.
                </p>
                <p>
                  Our people are united by a shared passion for innovation, integrity, and impact,
                  ensuring that every solution we create drives measurable value for our users.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] rounded-xl bg-white/10 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center">
                    <Users className="w-12 h-12 text-white/40" />
                  </div>
                </div>
                <div className="aspect-[4/3] rounded-xl bg-white/10 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center">
                    <Globe className="w-12 h-12 text-white/40" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Erik Ford - Founder Section */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-[400px_1fr] gap-12 items-start">
            {/* Photo */}
            <div className="relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a3a5c] to-[#0d1f33]">
                <Image
                  src="/Erik-Ford.png"
                  alt="Erik Ford - Founder & CEO"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>

            {/* Bio Content */}
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl mb-2">Erik Ford</h2>
              <p className="text-lg text-white/60 mb-8">Founder & CEO</p>

              {/* Company Builder */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-6 bg-[var(--cq-button-primary)]" />
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    {erikExperience.companyBuilder.title}
                  </h3>
                </div>
                <ul className="space-y-2 pl-4">
                  {erikExperience.companyBuilder.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Investor */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-6 bg-[var(--cq-button-primary)]" />
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    {erikExperience.investor.title}
                  </h3>
                </div>
                <ul className="space-y-2 pl-4">
                  {erikExperience.investor.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Community Builder */}
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-6 bg-[var(--cq-button-primary)]" />
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Award className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    {erikExperience.communityBuilder.title}
                  </h3>
                </div>
                <ul className="space-y-2 pl-4">
                  {erikExperience.communityBuilder.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Partner Logos */}
              <div className="flex flex-wrap gap-6 items-center pt-6 border-t border-white/10">
                {partnerLogos.map((logo, i) => (
                  <div
                    key={i}
                    className="text-sm text-white/40 font-medium tracking-wide uppercase"
                  >
                    {logo}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              <Heart className="w-3 h-3 mr-1.5" />
              Our Values
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">What we stand for</h2>
            <p className="text-[var(--cq-text-secondary)] max-w-2xl mx-auto">
              These principles guide everything we do, from product decisions to how we treat our customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background"
              >
                <div className="inline-flex p-3 rounded-xl bg-[var(--cq-surface-secondary)] mb-6">
                  <value.icon className="w-6 h-6 text-[var(--cq-button-primary)]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Target className="w-3 h-3 mr-1.5" />
                Our Mission
              </Badge>
              <h2 className="font-serif text-4xl tracking-tight mb-6">
                Leveling the playing field
              </h2>
              <div className="space-y-4 text-[var(--cq-text-secondary)] leading-relaxed">
                <p>
                  Fundraising has traditionally been a relationship-driven business. Large, established
                  funds with deep networks had a significant advantage over emerging managers.
                </p>
                <p>
                  We built CQ to change that. By leveraging AI and the most comprehensive investor
                  database in the industry, we give every fund manager the tools they need to find
                  and connect with the right investors.
                </p>
                <p>
                  Our platform has helped hundreds of funds—from first-time managers to established
                  firms—raise capital more efficiently. And we&apos;re just getting started.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-[var(--cq-button-primary)]/10 to-[var(--cq-background-brand)]/10 flex items-center justify-center">
                <div className="text-center p-8">
                  <Globe className="w-24 h-24 mx-auto mb-6 text-[var(--cq-button-primary)]" />
                  <p className="font-serif text-2xl text-[var(--cq-text-primary)]">
                    &quot;Every fund deserves a fair shot at raising capital.&quot;
                  </p>
                  <p className="text-sm text-[var(--cq-text-territory)] mt-4">— CQ Founding Principle</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              <MapPin className="w-3 h-3 mr-1.5" />
              Our Location
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">Our Office</h2>
            <p className="text-[var(--cq-text-secondary)]">
              Visit us at our headquarters in Boca Raton, Florida.
            </p>
          </div>

          <div className="max-w-lg mx-auto">
            <div className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background text-center">
              <div className="inline-flex p-4 rounded-xl bg-[var(--cq-surface-secondary)] mb-6">
                <Building2 className="w-8 h-8 text-[var(--cq-button-primary)]" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Renn Labs</h3>
              <p className="text-[var(--cq-button-primary)] mb-4">Headquarters</p>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                Florida Atlantic Blvd<br />
                Boca Raton, FL 33431<br />
                United States
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Users className="w-3 h-3 mr-1.5" />
                Careers
              </Badge>
              <h2 className="font-serif text-4xl tracking-tight mb-6">Join our team</h2>
              <p className="text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
                We&apos;re always looking for talented people who are passionate about transforming
                the fundraising industry. Join us and help build something meaningful.
              </p>
              <div className="space-y-4 text-[var(--cq-text-secondary)]">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                  Competitive compensation & equity
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                  Flexible remote work options
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                  Comprehensive health benefits
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                  Unlimited PTO
                </div>
              </div>
              <div className="mt-8">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Get in touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-[var(--cq-button-primary)]/10 to-[var(--cq-background-brand)]/10 flex items-center justify-center">
                <div className="text-center p-8">
                  <Users className="w-24 h-24 mx-auto mb-6 text-[var(--cq-button-primary)]" />
                  <p className="font-serif text-2xl text-[var(--cq-text-primary)]">
                    Build something meaningful
                  </p>
                  <p className="text-sm text-[var(--cq-text-territory)] mt-4">Join our growing team</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Badge className="mb-4 bg-white/10 text-white border-0">
            <Mail className="w-3 h-3 mr-1.5" />
            Get in touch
          </Badge>
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
            Let&apos;s talk
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Have questions about CQ? Want to learn more about how we can help your fund? We&apos;d love to hear from you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="h-14 px-10 text-lg bg-white text-[var(--cq-background-brand)] hover:bg-white/90"
              asChild
            >
              <Link href="/contact">
                Contact sales
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-10 text-lg border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/contact">Schedule a demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--cq-stroke-primary)] py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <Image src="/cq-logo.svg" alt="CQ" width={56} height={56} className="mb-4" />
              <p className="text-sm text-[var(--cq-text-territory)] max-w-xs">
                AI-powered fundraising platform for alternative investments.
              </p>
            </div>
            {[
              {
                title: "Product",
                links: [
                  { label: "Memo Generation", href: "/product/memo-generation" },
                  { label: "Due Diligence", href: "/product/due-diligence" },
                  { label: "Pricing", href: "/pricing" },
                ]
              },
              {
                title: "Company",
                links: [
                  { label: "About", href: "/company" },
                  { label: "Contact", href: "/contact" },
                ]
              },
              {
                title: "Resources",
                links: [
                  { label: "Insights", href: "/resources/insights" },
                  { label: "Glossary", href: "/resources/glossary" },
                  { label: "Database", href: "/resources/database" },
                  { label: "Handbook", href: "/resources/handbook" },
                ]
              },
            ].map((col, i) => (
              <div key={i}>
                <div className="font-semibold mb-4 text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                  {col.title}
                </div>
                <ul className="space-y-3">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <Link
                        href={link.href}
                        className="text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--cq-stroke-secondary)]">
            <p className="text-sm text-[var(--cq-text-territory)]">
              © {new Date().getFullYear()} CQ. All rights reserved.
            </p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
