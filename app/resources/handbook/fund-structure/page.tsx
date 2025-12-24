"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronRight,
  Clock,
  List,
  Scale,
  Globe,
  DollarSign,
  Users,
  FileCheck,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "us-landscape", title: "US Regulatory Landscape", level: 1 },
  { id: "rule-506b", title: "Rule 506(b)", level: 2 },
  { id: "rule-506c", title: "Rule 506(c)", level: 2 },
  { id: "form-d", title: "Form D Filing", level: 2 },
  { id: "eu-routes", title: "European Routes", level: 1 },
  { id: "aifmd", title: "AIFMD Passport", level: 2 },
  { id: "nppr", title: "NPPR", level: 2 },
  { id: "eltif", title: "ELTIF 2.0", level: 2 },
  { id: "fee-economics", title: "Fee & Economics Structure", level: 1 },
  { id: "service-providers", title: "Service Provider Ecosystem", level: 1 },
  { id: "checklist", title: "LP-Ready Deliverables", level: 1 },
]

const chapters = [
  { number: "01", title: "Defining Your Investment Thesis", href: "/resources/handbook/investment-thesis" },
  { number: "02", title: "Building Your Sourcing Edge", href: "/resources/handbook/sourcing-edge" },
  { number: "03", title: "Fund Structure: 506(b), AIFMD & ELTIF", href: "/resources/handbook/fund-structure" },
  { number: "04", title: "US Marketing Rules & SEC Compliance", href: "/resources/handbook/us-marketing-compliance" },
  { number: "05", title: "EU Fundraising Routes", href: "/resources/handbook/eu-fundraising-routes" },
  { number: "06", title: "Building Your LP Data Room & DDQ", href: "/resources/handbook/data-room-preparation" },
  { number: "07", title: "LP Targeting: Family Offices to FoFs", href: "/resources/handbook/lp-targeting" },
  { number: "08", title: "Running Your Fundraising Process", href: "/resources/handbook/fundraising-process" },
  { number: "09", title: "First Close: Funnel & Metrics", href: "/resources/handbook/first-close-metrics" },
  { number: "10", title: "The Final Close Checklist", href: "/resources/handbook/final-close" },
  { number: "11", title: "LP Reporting & Communication", href: "/resources/handbook/lp-reporting" },
  { number: "12", title: "Secondaries & Continuation Funds", href: "/resources/handbook/secondaries-liquidity" },
]

export default function ChapterPage() {
  const [activeSection, setActiveSection] = useState("overview")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "-100px 0px -66% 0px" }
    )

    tableOfContents.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const currentChapterIndex = 2
  const prevChapter = chapters[currentChapterIndex - 1]
  const nextChapter = chapters[currentChapterIndex + 1]

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero */}
      <section className="relative py-16 bg-[var(--cq-surface-secondary)]/30 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mb-6">
            <Link href="/resources" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Resources
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/resources/handbook" className="hover:text-[var(--cq-text-primary)] transition-colors">
              The Fund One Handbook
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[var(--cq-text-primary)]">Chapter 3</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 03
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            Fund Structure: 506(b), AIFMD & ELTIF
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            A guide through US and EU regulatory pathways for structuring your first fund, balancing compliance requirements with operational feasibility.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>20 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>12 sections</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid lg:grid-cols-[1fr_280px] gap-12">
          {/* Main Content */}
          <article className="prose prose-lg max-w-none">
            {/* Overview */}
            <section id="overview" className="scroll-mt-24 mb-16">
              <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed">
                This chapter guides emerging fund managers through US and EU regulatory pathways for structuring their first fund, balancing compliance requirements with operational feasibility.
              </p>
            </section>

            {/* US Regulatory Landscape */}
            <section id="us-landscape" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Scale className="w-8 h-8 text-[var(--cq-button-primary)]" />
                US Regulatory Landscape
              </h2>

              {/* Rule 506(b) */}
              <div id="rule-506b" className="scroll-mt-24 mb-8 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h3 className="font-semibold text-xl mb-4">Rule 506(b): Private Offering Safe Harbor</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Core Mechanism</h4>
                    <p className="text-[var(--cq-text-secondary)] text-sm">
                      Permits unlimited capital from accredited investors plus up to 35 sophisticated non-accredited purchasers, provided no general solicitation occurs. Verification of accredited status relies on reasonable belief without third-party confirmation.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Operational Requirements</h4>
                    <p className="text-[var(--cq-text-secondary)] text-sm">
                      Enhanced disclosures apply if non-accredited investors participate. Managers must document pre-existing relationships and maintain state notice filings alongside SEC Form D within 15 calendar days of first sale.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                    <p className="text-sm font-medium">Best fit: Relationship-driven raises targeting founders, operators, and friendly family offices where private communications align with strategy.</p>
                  </div>
                </div>
              </div>

              {/* Rule 506(c) */}
              <div id="rule-506c" className="scroll-mt-24 mb-8 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h3 className="font-semibold text-xl mb-4">Rule 506(c): Public Marketing Path</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Core Mechanism</h4>
                    <p className="text-[var(--cq-text-secondary)] text-sm">
                      Permits public advertising across channels (LinkedIn, conferences, podcasts) exclusively to accredited investors with documented verification. Methods include CPA letters, tax returns, brokerage statements, or third-party verifiers.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Operational Requirements</h4>
                    <p className="text-[var(--cq-text-secondary)] text-sm">
                      Develop verification and marketing policies; gate subscription flows until accreditation confirmation; maintain evidence in data room; re-verify at rolling closes.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                    <p className="text-sm font-medium">Best fit: Scaling top-of-funnel through content and public visibility while accepting accredited-only investor base.</p>
                  </div>
                </div>
              </div>

              {/* Form D */}
              <div id="form-d" className="scroll-mt-24 mb-8 p-6 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
                <h3 className="font-semibold text-xl mb-4 text-amber-800 dark:text-amber-200">Form D Filing</h3>
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  Filing deadline is <strong>15 calendar days</strong> after first irrevocable contractual commitment. Missed filings trigger SEC enforcement and potential Rule 507 disqualification from Reg D exemptions. State &quot;blue sky&quot; notice filings remain required despite federal preemption under NSMIA.
                </p>
              </div>

              {/* Formation Budget */}
              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h4 className="font-semibold mb-3">Formation Budget Ranges</h4>
                <p className="text-sm text-[var(--cq-text-secondary)]">
                  Legal formation typically ranges from <strong>$20,000 to $150,000+</strong> depending on entity complexity, tax structure, and counsel tier. Platformized alternatives (AngelList, Allocations) publish transparent pricing baselines for fund administration.
                </p>
              </div>
            </section>

            {/* European Routes */}
            <section id="eu-routes" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Globe className="w-8 h-8 text-[var(--cq-button-primary)]" />
                European Routes
              </h2>

              {/* AIFMD */}
              <div id="aifmd" className="scroll-mt-24 mb-6 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h3 className="font-semibold text-xl mb-4">AIFMD Passport</h3>
                <p className="text-[var(--cq-text-secondary)] text-sm mb-4">
                  EU-domiciled AIFMs managing EU AIFs gain pan-European marketing access to professional investors post-authorization. AIFMD II (Directive 2024/927) entered force April 15, 2024, with transposition deadline April 16, 2026.
                </p>
                <p className="text-[var(--cq-text-secondary)] text-sm">
                  Amendments address delegation, liquidity risk, reporting, and depositary oversight.
                </p>
              </div>

              {/* NPPR */}
              <div id="nppr" className="scroll-mt-24 mb-6 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h3 className="font-semibold text-xl mb-4">National Private Placement Regimes (NPPR)</h3>
                <p className="text-[var(--cq-text-secondary)] text-sm">
                  Non-EU managers or non-qualifying structures may market country-by-country under varying Member State rules. This approach requires localized filings, timelines, and ongoing reporting obligations, making it suitable for measured market testing rather than scalable access.
                </p>
              </div>

              {/* ELTIF */}
              <div id="eltif" className="scroll-mt-24 mb-6 p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
                <h3 className="font-semibold text-xl mb-4">ELTIF 2.0: Retail-Accessible Long-Term Assets</h3>
                <p className="text-[var(--cq-text-primary)] text-sm mb-4">
                  The new European regime (Regulation 2023/606, effective January 10, 2024) enables semi-liquid distribution to retail/private-wealth investors.
                </p>
                <p className="text-[var(--cq-text-primary)] text-sm">
                  Regulatory Technical Standards (effective October 26, 2024) mandate strict redemption architectures, liquidity-management tools, transfer-matching protocols, and cost disclosures. Quarterly dealing with notice periods and conservative liquidity sleeves represent common operating models.
                </p>
              </div>
            </section>

            {/* Fee & Economics */}
            <section id="fee-economics" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <DollarSign className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Fee & Economics Structure
              </h2>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Management Fees</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Many emerging funds propose 2% during investment period with step-downs thereafter, calibrated to headcount and operating budgets.</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Carry Structures</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">European (fund-as-a-whole waterfall) or American (deal-by-deal, faster distributions but requiring escrow/clawback) approaches.</p>
                </div>
              </div>

              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h4 className="font-semibold mb-2">GP Commitment</h4>
                <p className="text-sm text-[var(--cq-text-secondary)]">
                  No statutory minimum exists; LPs expect meaningful, cash-funded, at-risk capital with transparent financing sources and timing. ILPA Principles 3.0 and Model LPA templates standardize presentations.
                </p>
              </div>
            </section>

            {/* Service Providers */}
            <section id="service-providers" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Users className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Service Provider Ecosystem
              </h2>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Fund Administration</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Pricing depends on LP count, entity complexity, jurisdictions, and bundled services (portal, deal operations, tax). Published anchors from AngelList and Allocations provide transparent baselines.</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Legal Counsel</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Formation fees span $20,000–$150,000+ based on structure complexity. Larger firms publish detailed SOWs clarifying organizational expenses and negotiation friction points.</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">AML/KYC & Investor Onboarding</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Standard due diligence includes sanctions/PEP screening and source-of-funds verification. ELTIF 2.0 adds appropriateness/suitability checks for retail investors.</p>
                </div>
              </div>
            </section>

            {/* LP-Ready Checklist */}
            <section id="checklist" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FileCheck className="w-8 h-8 text-[var(--cq-button-primary)]" />
                LP-Ready Deliverables Checklist
              </h2>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-4">US (506b/c)</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Offering mechanics memo detailing rule selection, investor eligibility, Form D timeline</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Marketing & verification policy with internal control workflows</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Regulatory calendar showing Form D filing date, state deadlines</span>
                    </li>
                  </ul>
                </div>
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-4">EU (AIFMD/NPPR/ELTIF)</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">AIFMD II gap-assessment and passport readiness timeline</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">NPPR country matrix with filing forms, fees, timelines</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">ELTIF 2.0 operational pack: redemption calendars, LMT governance</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Chapter Navigation */}
            <nav className="flex items-center justify-between pt-8 border-t border-[var(--cq-stroke-primary)]">
              <div>
                {prevChapter && (
                  <Link
                    href={prevChapter.href}
                    className="group flex items-center gap-2 text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm">Previous: {prevChapter.title}</span>
                  </Link>
                )}
              </div>
              <div>
                {nextChapter && (
                  <Link
                    href={nextChapter.href}
                    className="group flex items-center gap-2 text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                  >
                    <span className="text-sm">Next: {nextChapter.title}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
              </div>
            </nav>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                  On this page
                </h3>
                <nav className="space-y-1">
                  {tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block py-1.5 text-sm transition-colors ${
                        item.level === 2 ? "pl-4" : ""
                      } ${
                        activeSection === item.id
                          ? "text-[var(--cq-button-primary)] font-medium"
                          : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      }`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                  All Chapters
                </h3>
                <nav className="space-y-1">
                  {chapters.map((chapter, i) => (
                    <Link
                      key={i}
                      href={chapter.href}
                      className={`block py-1.5 text-sm transition-colors ${
                        i === currentChapterIndex
                          ? "text-[var(--cq-button-primary)] font-medium"
                          : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      }`}
                    >
                      {chapter.number}. {chapter.title}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="p-5 rounded-xl bg-[var(--cq-background-brand)] text-white">
                <h3 className="font-semibold mb-2">Structure your fund right</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ connects you with service providers and helps manage fund documentation.
                </p>
                <Button size="sm" className="w-full bg-white text-[var(--cq-background-brand)] hover:bg-white/90" asChild>
                  <Link href="https://app.capq.ai/home/">
                    Get started free
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>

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
