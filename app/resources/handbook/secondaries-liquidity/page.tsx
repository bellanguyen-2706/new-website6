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
  TrendingUp,
  Users,
  Scale,
  FileCheck,
  AlertTriangle,
  Briefcase,
  RefreshCw,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "market-boom", title: "The Secondary Market Boom", level: 1 },
  { id: "participants", title: "Market Participants", level: 1 },
  { id: "continuation-funds", title: "Continuation Funds 101", level: 1 },
  { id: "gp-led-governance", title: "GP-Led Secondaries Governance", level: 1 },
  { id: "wind-down", title: "Fund Wind-Down Strategy", level: 1 },
  { id: "emerging-managers", title: "For Emerging Managers", level: 1 },
  { id: "outlook", title: "Market Outlook 2025-2026", level: 1 },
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

  const currentChapterIndex = 11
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
            <span className="text-[var(--cq-text-primary)]">Chapter 12</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 12
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            Secondaries & Continuation Funds
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            Liquidity strategies for emerging managers—understanding the secondaries market, continuation fund mechanics, GP-led restructurings, and wind-down tactics that LPs expect.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>12 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>8 sections</span>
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
                This chapter addresses liquidity strategies for emerging fund managers. The secondaries market has evolved from a niche exit mechanism to a core toolkit. LPs now expect emerging managers to have a &quot;written policy showing understanding of liquidity options&quot;—even for Fund I.
              </p>
            </section>

            {/* The Secondary Market Boom */}
            <section id="market-boom" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-[var(--cq-button-primary)]" />
                The Secondary Market Boom
              </h2>

              <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
                <p className="text-[var(--cq-text-primary)] font-medium text-lg">
                  Global secondaries reached record volumes: <strong>$156B-$162B in 2024</strong>, with H1-2025 continuing the pace.
                </p>
              </div>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Structural drivers behind the boom:
              </p>

              <div className="space-y-3">
                {[
                  "Extended hold periods averaging 6-7 years, up from historical 4-5 year norms",
                  "LP liquidity needs as portfolios become denominator-constrained",
                  "Manager transition timing as GPs seek to recycle capital earlier",
                  "Continuation fund structures offering legacy LP optionality",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Market Participants */}
            <section id="participants" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Users className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Secondary Market Participants
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <div className="flex items-center gap-2 mb-3">
                    <Briefcase className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    <h4 className="font-semibold">LP Sellers</h4>
                  </div>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Pensions, endowments, and institutional allocators seeking liquidity or rebalancing portfolios.
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    <h4 className="font-semibold">Secondary Buyers</h4>
                  </div>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Dedicated funds (Lexington, Coller, Apollo) and multi-strategy managers with secondaries mandates.
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <div className="flex items-center gap-2 mb-3">
                    <RefreshCw className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    <h4 className="font-semibold">GP-Led Restructurings</h4>
                  </div>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Continuation vehicles offering legacy LPs sell-or-roll elections with new capital infusion.
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <div className="flex items-center gap-2 mb-3">
                    <Scale className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    <h4 className="font-semibold">Advisers</h4>
                  </div>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Investment banks and asset managers expanding secondaries capabilities and placement.
                  </p>
                </div>
              </div>
            </section>

            {/* Continuation Funds 101 */}
            <section id="continuation-funds" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Continuation Funds 101
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                A continuation vehicle is a new fund purchasing mature assets from your existing fund, enabling extended hold periods without forced sales.
              </p>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30 mb-6">
                <h4 className="font-semibold mb-4">Key Features</h4>
                <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    Typically single-asset or multi-asset structures
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    5-7 year term with new follow-on reserves
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    Clean sell-or-roll election mechanics for legacy LPs
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    Independent fairness/valuation opinions required
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Process Elements LPs Scrutinize
                </h4>
                <div className="grid sm:grid-cols-2 gap-4 text-sm text-[var(--cq-text-secondary)]">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Clear LP choice documentation
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Independent price validation
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Written conflicts disclosures
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Competitive buyer process
                  </div>
                </div>
              </div>
            </section>

            {/* GP-Led Secondaries Governance */}
            <section id="gp-led-governance" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Scale className="w-8 h-8 text-[var(--cq-button-primary)]" />
                GP-Led Secondaries Governance
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                GP-led transactions require careful governance to manage inherent conflicts:
              </p>

              <div className="space-y-3 mb-6">
                {[
                  "Early LPAC briefing on rationale and conflicts",
                  "Independent fairness opinion at closing",
                  "Competitive adviser-run market check",
                  "Transparent dual-level fee and carry disclosures",
                  "20-30 business-day election windows for LPs",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
                  <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">~90%</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">LP portfolio trades as % of NAV</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
                  <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">Tighter</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">GP-led deal discounts as buyer competition increased</p>
                </div>
              </div>
            </section>

            {/* Fund Wind-Down Strategy */}
            <section id="wind-down" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FileCheck className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Fund Wind-Down Strategy
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Document a liquidation sequence before you need it:
              </p>

              <div className="space-y-3 mb-6">
                {[
                  { step: "1", title: "Extension Request", desc: "Cost/NAV + carry mechanics documentation" },
                  { step: "2", title: "GP-Led Continuation Evaluation", desc: "Assess asset quality and LP appetite" },
                  { step: "3", title: "Targeted Secondary Sales", desc: "Individual asset or portfolio sales" },
                  { step: "4", title: "Distribution-in-Kind (DIK)", desc: "Direct asset transfers to LPs" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <span className="px-3 py-2 text-lg font-mono font-bold rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] min-w-[48px] text-center">
                      {item.step}
                    </span>
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-[var(--cq-text-secondary)]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h4 className="font-semibold mb-3">DIK Pre-Documentation</h4>
                <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Custody paths and transfer mechanics
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Tax implications by LP jurisdiction
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Post-DIK reporting cadence
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Stress-test scenarios: 30% of NAV requiring 3 additional years
                  </li>
                </ul>
              </div>
            </section>

            {/* For Emerging Managers */}
            <section id="emerging-managers" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                For Emerging Managers
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Having documented liquidity policies—even if no transaction occurs in Fund I—signals institutional readiness:
              </p>

              <div className="p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)] mb-6">
                <h4 className="font-semibold mb-4">Immediate Deliverables</h4>
                <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    One-page Liquidity & Continuation Strategy document
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    Two-slide summary of continuation options and triggers
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    Sample LP election forms and timelines
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    Conflicts memo framework aligned with ILPA guidance
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                <p className="text-sm font-medium flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  LPs expect &quot;a plan, not &apos;we&apos;ll see.&apos;&quot; Having documented policy signals institutional maturity.
                </p>
              </div>
            </section>

            {/* Market Outlook */}
            <section id="outlook" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Market Outlook 2025-2026
              </h2>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Volumes Remain Elevated</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Structural demand continues as LP portfolios mature and denominator effects persist through 2025-2026.
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Buyer Terms Tightening</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Emphasis on meaningful GP rollover and cleaner fee structures. Buyers increasingly selective on quality.
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
                  <h4 className="font-semibold mb-2">Continuation Funds: Standard Toolkit</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    No longer edge cases—continuation vehicles are now mainstream. Premium assets clear with competitive pricing; weaker stories face discount pressure.
                  </p>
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
                {nextChapter ? (
                  <Link
                    href={nextChapter.href}
                    className="group flex items-center gap-2 text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                  >
                    <span className="text-sm">Next: {nextChapter.title}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <Link
                    href="/resources/handbook"
                    className="group flex items-center gap-2 text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                  >
                    <span className="text-sm">Back to Handbook</span>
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
                <h3 className="font-semibold mb-2">Plan your exit strategy</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ helps you document liquidity policies and track secondary opportunities.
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
