import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FileText,
  Sparkles,
  Target,
  Users,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const chapters = [
  {
    number: "01",
    title: "Defining Your Investment Thesis",
    description: "Creating a clear, defensible investment narrative with specific positioning and competitive advantages to drive LP conviction and disciplined deal selection.",
    topics: ["Investment philosophy", "Market positioning", "Competitive edge", "Track record narrative"],
    href: "/resources/handbook/investment-thesis",
  },
  {
    number: "02",
    title: "Building Your Sourcing Edge",
    description: "Developing repeatable deal flow mechanisms, leveraging relationships and data analytics to create proprietary investment opportunities.",
    topics: ["Deal sourcing strategies", "Network development", "Data-driven prospecting", "Relationship building"],
    href: "/resources/handbook/sourcing-edge",
  },
  {
    number: "03",
    title: "Fund Structure: 506(b), AIFMD & ELTIF",
    description: "Comparing U.S. and European regulatory pathways, aligning GP/LP economics, and establishing scalable fund architecture.",
    topics: ["US fund structures", "European regulations", "GP/LP alignment", "Fee structures"],
    href: "/resources/handbook/fund-structure",
  },
  {
    number: "04",
    title: "US Marketing Rules & SEC Compliance",
    description: "Navigating SEC Marketing Rule requirements and performance advertising standards for compliant LP-facing materials.",
    topics: ["SEC Marketing Rule", "Performance advertising", "Compliance requirements", "Marketing materials"],
    href: "/resources/handbook/us-marketing-compliance",
  },
  {
    number: "05",
    title: "EU Fundraising Routes",
    description: "Evaluating AIFMD, NPPR, and country-specific pathways for capital-efficient European fundraising.",
    topics: ["AIFMD compliance", "National private placement", "Cross-border marketing", "Regulatory pathways"],
    href: "/resources/handbook/eu-fundraising-routes",
  },
  {
    number: "06",
    title: "Building Your LP Data Room & DDQ",
    description: "Structuring professional due diligence documentation to reduce friction and demonstrate operational maturity.",
    topics: ["Data room organization", "DDQ preparation", "Document templates", "Investor expectations"],
    href: "/resources/handbook/data-room-preparation",
  },
  {
    number: "07",
    title: "LP Targeting: Family Offices to Fund-of-Funds",
    description: "Segmenting the LP universe and matching LP types to fund strategy and check sizes.",
    topics: ["LP segmentation", "Check size matching", "Investor preferences", "Outreach prioritization"],
    href: "/resources/handbook/lp-targeting",
  },
  {
    number: "08",
    title: "Running Your Fundraising Process",
    description: "Establishing structured, repeatable fundraising workflows and LP pipeline management.",
    topics: ["Pipeline management", "Meeting cadence", "Follow-up systems", "CRM best practices"],
    href: "/resources/handbook/fundraising-process",
  },
  {
    number: "09",
    title: "First Close: Funnel & Metrics",
    description: "Defining momentum indicators—capital raised, pipeline quality, LP composition—to de-risk remaining fundraising.",
    topics: ["First close strategy", "Momentum building", "Anchor investors", "Funnel metrics"],
    href: "/resources/handbook/first-close-metrics",
  },
  {
    number: "10",
    title: "The Final Close Checklist",
    description: "Managing allocations, anchoring remaining commitments, and leveraging the announcement for Fund II positioning.",
    topics: ["Final close execution", "Allocation management", "Announcement strategy", "Fund II preparation"],
    href: "/resources/handbook/final-close",
  },
  {
    number: "11",
    title: "LP Reporting & Communication",
    description: "Building disciplined reporting cadence and narrative to maintain LP alignment and re-up readiness.",
    topics: ["Quarterly reporting", "LP communications", "Performance updates", "Re-up preparation"],
    href: "/resources/handbook/lp-reporting",
  },
  {
    number: "12",
    title: "Secondaries & Continuation Funds",
    description: "Understanding GP- and LP-led secondaries and strip sales for managing duration and stakeholder alignment.",
    topics: ["Secondary transactions", "Continuation funds", "Liquidity options", "Stakeholder management"],
    href: "/resources/handbook/secondaries-liquidity",
  },
]

const resources = [
  "Step-by-step checklists and decision trees",
  "DDQ templates and response banks",
  "LP reporting samples and frameworks",
  "Budget benchmarks and operating rhythms",
  "Weekly IC, monthly IR, and quarterly close mechanics",
  "Audit readiness documentation",
]

const whoIsThisFor = [
  {
    icon: Users,
    title: "First-Time Fund Managers",
    description: "Launching your debut fund and need a comprehensive roadmap for the fundraising journey.",
  },
  {
    icon: Target,
    title: "Emerging Managers",
    description: "Scaling from Fund I to Fund II with institutional best practices and refined processes.",
  },
  {
    icon: FileText,
    title: "Placement Agents",
    description: "Supporting clients with structured fundraising approaches and professional documentation.",
  },
]

export default function HandbookPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero */}
      <section className="relative py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              <BookMarked className="w-3 h-3 mr-1.5" />
              The Fund One Handbook
            </Badge>
            <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-6">
              The complete guide to raising your first fund
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed mb-8">
              A comprehensive 12-chapter guide designed to help first-time and emerging asset managers navigate fundraising for their inaugural fund in 2025-2026.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="h-14 px-10 text-lg bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90" asChild>
                <Link href="#chapters">
                  Start reading
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-10 text-lg" asChild>
                <Link href="/contact">
                  Get personalized guidance
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              <Users className="w-3 h-3 mr-1.5" />
              Who Is This For
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">
              Built for emerging fund managers
            </h2>
            <p className="text-[var(--cq-text-secondary)]">
              Whether you&apos;re raising your first fund or refining your approach, this handbook provides the framework you need.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whoIsThisFor.map((item, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background text-center"
              >
                <div className="inline-flex p-4 rounded-xl bg-[var(--cq-badge-blue)] mb-6">
                  <item.icon className="w-8 h-8 text-[var(--cq-button-primary)]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-[var(--cq-text-secondary)]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section id="chapters" className="py-24 bg-[var(--cq-surface-secondary)]/30 scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              <BookOpen className="w-3 h-3 mr-1.5" />
              12 Chapters
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">
              A complete fundraising curriculum
            </h2>
            <p className="text-[var(--cq-text-secondary)]">
              From defining your thesis to managing your first close, every step is covered.
            </p>
          </div>

          <div className="space-y-6">
            {chapters.map((chapter, i) => (
              <Link
                key={i}
                href={chapter.href}
                className="group block p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="font-serif text-5xl text-[var(--cq-button-primary)]/30 group-hover:text-[var(--cq-button-primary)]/50 transition-colors">
                    {chapter.number}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors">
                      {chapter.title}
                    </h3>
                    <p className="text-[var(--cq-text-secondary)] mb-4 leading-relaxed">
                      {chapter.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {chapter.topics.map((topic, j) => (
                        <span
                          key={j}
                          className="px-3 py-1 text-xs rounded-full bg-[var(--cq-surface-secondary)] text-[var(--cq-text-territory)]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ChevronRight className="hidden md:block w-6 h-6 text-[var(--cq-text-territory)] group-hover:text-[var(--cq-button-primary)] group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Included */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Sparkles className="w-3 h-3 mr-1.5" />
                Included Resources
              </Badge>
              <h2 className="font-serif text-4xl tracking-tight mb-6">
                Practical tools and templates
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
                Beyond the educational content, the handbook includes actionable resources to implement what you learn.
              </p>

              <div className="space-y-4">
                {resources.map((resource, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">{resource}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-[var(--cq-button-primary)]/10 to-[var(--cq-background-brand)]/10 border border-[var(--cq-stroke-primary)] flex items-center justify-center">
                <div className="text-center p-8">
                  <BookMarked className="w-24 h-24 mx-auto mb-6 text-[var(--cq-button-primary)]" />
                  <p className="font-serif text-2xl mb-2">The Fund One Handbook</p>
                  <p className="text-sm text-[var(--cq-text-territory)]">12 chapters • 50+ templates</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
            Ready to launch your fund?
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Use CQ alongside the handbook to streamline your fundraising process with AI-powered tools and our comprehensive investor database.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="h-14 px-10 text-lg bg-white text-[var(--cq-background-brand)] hover:bg-white/90" asChild>
              <Link href="https://app.capq.ai/home/">
                Get started free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-10 text-lg border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/contact">
                Book a demo
              </Link>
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
