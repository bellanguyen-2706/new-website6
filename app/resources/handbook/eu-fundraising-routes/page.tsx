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
  Globe,
  Map,
  Calendar,
  FileCheck,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "timeline", title: "EU Regulatory Timeline", level: 1 },
  { id: "route-aifmd", title: "Route 1: AIFMD Passport", level: 1 },
  { id: "route-nppr", title: "Route 2: NPPR", level: 1 },
  { id: "route-eltif", title: "Route 3: ELTIF 2.0", level: 1 },
  { id: "gap-assessment", title: "AIFMD II Gap-Assessment", level: 1 },
  { id: "decision-tree", title: "Decision Tree", level: 1 },
  { id: "practical-timeline", title: "Practical Timeline", level: 1 },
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

  const currentChapterIndex = 4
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
            <span className="text-[var(--cq-text-primary)]">Chapter 5</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 05
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            EU Fundraising Routes
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            A guide for emerging asset managers on raising capital in Europe through three main regulatory pathways, with focus on AIFMD compliance and ELTIF 2.0 opportunities.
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
                This chapter guides emerging asset managers on raising capital in Europe through three main regulatory pathways. ELTIF 2.0 opens private-wealth channels for illiquid strategies through periodic redemptions and transparent LMT governance.
              </p>
            </section>

            {/* EU Regulatory Timeline */}
            <section id="timeline" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Calendar className="w-8 h-8 text-[var(--cq-button-primary)]" />
                EU Regulatory Timeline
              </h2>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-button-primary)] text-white">March 2024</span>
                    <h4 className="font-semibold">AIFMD II Enters Force</h4>
                  </div>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Member States must transpose by April 16, 2026</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">October 2024</span>
                    <h4 className="font-semibold">ELTIF 2.0 RTS Operational</h4>
                  </div>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Enables semi-liquid retail fund structures</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    AIFMD II introduces tighter controls around delegation oversight, liquidity risk management, loan origination, supervisory reporting, and depositary responsibilities.
                  </p>
                </div>
              </div>
            </section>

            {/* Route 1: AIFMD */}
            <section id="route-aifmd" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Globe className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Route 1: AIFMD Passport
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <p className="text-[var(--cq-text-secondary)] mb-6">
                  <strong>Purpose:</strong> Market EU AIFs to professional investors across the EU
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold text-sm mb-1">Timeline</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">~4 weeks after complete filing plus 2-6 weeks prep</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold text-sm mb-1">Costs</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">€10k-€40k legal/filings</p>
                  </div>
                </div>

                <h4 className="font-semibold mb-3">Requirements:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">EU AIFM status</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Depositary arrangement</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Valuation/liquidity policies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Annex IV reporting capability</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Route 2: NPPR */}
            <section id="route-nppr" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Map className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Route 2: NPPR
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <p className="text-[var(--cq-text-secondary)] mb-6">
                  <strong>Purpose:</strong> Market to professional investors in specific EU Member States
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold text-sm mb-1">Timeline</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">2-4 weeks per country</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold text-sm mb-1">Costs</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">€5k-€15k per jurisdiction</p>
                  </div>
                </div>

                <h4 className="font-semibold mb-3">Key Points:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Per-country registration under AIFMD Article 42</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Non-EU AIFMs can use this route; no pan-EU passport</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Article 23 disclosures required</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Annual/regulatory reporting and local legends required</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Route 3: ELTIF */}
            <section id="route-eltif" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Route 3: ELTIF 2.0
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
                <p className="text-[var(--cq-text-primary)] font-medium mb-6">
                  <strong>Purpose:</strong> Distribute to retail and professional investors across EU for long-term illiquid assets
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold text-sm mb-1">Timeline</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">6-8 months to first dealing</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold text-sm mb-1">Costs</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">€50k-€100k setup; €10k-€20k annually</p>
                  </div>
                </div>

                <h4 className="font-semibold mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Regulated wrapper enabling periodic redemptions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Liquidity-management tools (gates, notice periods, queues, anti-dilution)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Requires depositary, administrator, retail-grade compliance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Design from RTS backward: dealing frequency, notice periods, liquidity sleeve</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Gap Assessment */}
            <section id="gap-assessment" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FileCheck className="w-8 h-8 text-[var(--cq-button-primary)]" />
                AIFMD II Gap-Assessment
              </h2>

              <div className="p-4 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800 mb-6">
                <p className="text-sm text-amber-800 dark:text-amber-200 font-medium">
                  Deadline: April 2026 for full compliance
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Delegation</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Document delegated functions, responsible officers, supervisory routines (quarterly attestations, file reviews, onsite diligence)</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Liquidity Risk Management</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Refresh policies covering asset-level liquidation tiers, ex-ante LMT playbook, stress tests, board/IC reporting</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Loan-Originating AIFs</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">If applicable, write Credit Lifecycle Policy, portfolio concentration limits, credit monitoring MI</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Supervisory Reporting</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Build data dictionary, run dry-run Annex IV submissions, implement controls and audit trail</p>
                </div>
              </div>
            </section>

            {/* Decision Tree */}
            <section id="decision-tree" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Decision Tree
              </h2>

              <div className="space-y-3">
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background flex items-center gap-4">
                  <span className="px-3 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">AIFMD Passport</span>
                  <span className="text-sm text-[var(--cq-text-secondary)]">Professional investors, multi-country EU</span>
                </div>
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background flex items-center gap-4">
                  <span className="px-3 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">NPPR</span>
                  <span className="text-sm text-[var(--cq-text-secondary)]">Professional investors, 1-2 countries or non-EU AIFM</span>
                </div>
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background flex items-center gap-4">
                  <span className="px-3 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">ELTIF 2.0</span>
                  <span className="text-sm text-[var(--cq-text-secondary)]">Retail/private-wealth with periodic liquidity</span>
                </div>
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background flex items-center gap-4">
                  <span className="px-3 py-1 text-xs font-medium rounded bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">UK NPPR</span>
                  <span className="text-sm text-[var(--cq-text-secondary)]">UK focus</span>
                </div>
              </div>
            </section>

            {/* Practical Timeline */}
            <section id="practical-timeline" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Practical Timeline (2025-2026)
              </h2>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-20 flex-shrink-0">
                    <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-button-primary)] text-white">Q1 2025</span>
                  </div>
                  <div className="flex-1 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <p className="text-sm text-[var(--cq-text-secondary)]">Complete AIFMD II gap assessment</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-20 flex-shrink-0">
                    <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-button-primary)] text-white">Q2-Q3</span>
                  </div>
                  <div className="flex-1 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <p className="text-sm text-[var(--cq-text-secondary)]">Prepare passport notification pack</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-20 flex-shrink-0">
                    <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">Interim</span>
                  </div>
                  <div className="flex-1 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <p className="text-sm text-[var(--cq-text-secondary)]">Maintain NPPR country matrix with renewals</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-20 flex-shrink-0">
                    <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-button-primary)] text-white">Post-Apr 2026</span>
                  </div>
                  <div className="flex-1 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <p className="text-sm text-[var(--cq-text-secondary)]">Operate under transposed AIFMD II rules</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                <p className="text-[var(--cq-text-primary)] font-medium">
                  <strong>Key Takeaway:</strong> ELTIF 2.0 opens private-wealth channels for illiquid strategies through periodic redemptions and transparent LMT governance. Dual-track distribution (institutional AIF + retail ELTIF) represents pragmatic growth strategy for emerging managers targeting European LP base.
                </p>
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
                <h3 className="font-semibold mb-2">Expand to Europe</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ helps you connect with European LPs and navigate regulatory requirements.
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
