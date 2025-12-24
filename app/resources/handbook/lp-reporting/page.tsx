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
  FileText,
  Calendar,
  BarChart3,
  Shield,
  Mail,
  Users,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "quarterly-reporting", title: "Quarterly Reporting Standard", level: 1 },
  { id: "core-components", title: "Core Report Components", level: 1 },
  { id: "emerging-manager-tone", title: "Emerging Manager Tone", level: 1 },
  { id: "performance-narrative", title: "Year 1-2 Performance Narrative", level: 1 },
  { id: "audit-process", title: "Audit Process Essentials", level: 1 },
  { id: "communication-cadence", title: "Communication Cadence", level: 1 },
  { id: "regulatory-alignment", title: "Regulatory Alignment", level: 1 },
  { id: "fund-ii-groundwork", title: "Fund II Groundwork", level: 1 },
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

  const currentChapterIndex = 10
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
            <span className="text-[var(--cq-text-primary)]">Chapter 11</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 11
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            LP Reporting & Communication
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            Systematic LP reporting in Years 1-2—quarterly standards, management letters, audit readiness, and the communication cadence that builds Fund II credibility.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>16 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>9 sections</span>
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
                This chapter establishes a systematic approach to LP reporting during Years 1-2. The central thesis: consistency, transparency, and operational rigor are the foundations for Fund II credibility. LPs evaluate emerging managers not just on returns, but on communication quality—predictable reporting signals institutional readiness.
              </p>
            </section>

            {/* Quarterly Reporting Standard */}
            <section id="quarterly-reporting" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Calendar className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Quarterly Reporting Standard
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Establish fixed deadlines and stick to them. LPs benchmark managers against peers on timeliness:
              </p>

              <div className="space-y-3 mb-6">
                {[
                  { quarter: "Q1", deadline: "April 30", note: "45-60 days post-quarter" },
                  { quarter: "Q2", deadline: "July 31", note: "45-60 days post-quarter" },
                  { quarter: "Q3", deadline: "October 31", note: "45-60 days post-quarter" },
                  { quarter: "Q4 (Audited)", deadline: "February 28", note: "Draft financials, audit pending" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <span className="px-3 py-2 text-sm font-mono font-bold rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] min-w-[60px] text-center">
                      {item.quarter}
                    </span>
                    <div className="flex-1">
                      <p className="font-medium">{item.deadline}</p>
                      <p className="text-sm text-[var(--cq-text-secondary)]">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30 mb-6">
                <h4 className="font-semibold mb-3">Internal Process Controls</h4>
                <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Assign single report owner with documented internal SLAs
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    T+40 internal sign-off, T+45-60 distribution for Q1-Q3
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Use version control (&quot;v1.0 Prelim&quot; → &quot;v1.1 Final&quot;) with change logs
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Pre-brief LPAC/anchors 3-5 business days before material negative news
                  </li>
                </ul>
              </div>
            </section>

            {/* Core Report Components */}
            <section id="core-components" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FileText className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Core Report Components
              </h2>

              <div className="space-y-6">
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Badge variant="secondary">2-3 pages</Badge>
                    Management Letter
                  </h4>
                  <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      One-paragraph executive summary
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      Portfolio updates (5-8 company snapshots with dated events, KPIs)
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      Deployment & reserves status
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      Risk & liquidity narrative
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      90-day outlook with IC calendar
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-4">Financial Statements</h4>
                  <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      Balance sheet and investment schedule
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      Statement of operations and capital account rollforwards
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      ILPA v2.0 fee reconciliation
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-4">Supplemental Materials</h4>
                  <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      Company KPI one-pagers
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      Valuation methodology excerpts
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      Reserves plan & pipeline
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      ILPA Performance Template (net and gross equally prominent)
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h4 className="font-semibold mb-3">Sample Quarterly Outline</h4>
                <div className="grid sm:grid-cols-2 gap-4 text-sm text-[var(--cq-text-secondary)]">
                  <div>
                    <p><strong>Page 1:</strong> Cover + Executive Summary</p>
                    <p><strong>Pages 2-3:</strong> Portfolio Snapshots</p>
                    <p><strong>Pages 4-6:</strong> Financials + ILPA Extracts</p>
                  </div>
                  <div>
                    <p><strong>Page 7:</strong> Performance Table</p>
                    <p><strong>Page 8:</strong> Reserves & Pipeline</p>
                    <p><strong>Appendix:</strong> Valuation Policy, Side-Letter MFN, Glossary</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Emerging Manager Tone */}
            <section id="emerging-manager-tone" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Emerging Manager Tone (2025)
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                The most successful emerging managers lead with transparency over perfection:
              </p>

              <div className="space-y-3">
                {[
                  "Plainly state missed milestones with fixes—don't hide bad news",
                  "Explain drivers behind every metric with context and outlook",
                  "Pre-brief anchors on down rounds or covenant breaches",
                  "Include dated value-add vignettes tied to KPI movement",
                  "Maintain consistent structure and scannable format quarterly",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-lg bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                <p className="text-sm font-medium flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  Consistency matters more than perfection. LPs prefer predictable, honest updates over polished but sporadic communication.
                </p>
              </div>
            </section>

            {/* Performance Narrative */}
            <section id="performance-narrative" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <BarChart3 className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Year 1-2 Performance Narrative
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Acknowledge typical J-curve dynamics and set realistic expectations:
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
                  <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">0.5-0.7x</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Typical Year 1 MOIC</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
                  <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">0.8-1.2x</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Typical Year 2 MOIC</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  "Reference Cambridge Associates benchmarks for peer context",
                  "Emphasize deployment pacing, milestone achievement, early standouts",
                  "Tie commentary to ILPA Performance Template fields",
                  "Explain variance crisply, show DPI bridge",
                  "Include 12-24 month catalyst outlook",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Audit Process */}
            <section id="audit-process" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Audit Process (Year 1 Essentials)
              </h2>

              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
                  <p className="text-2xl font-serif text-[var(--cq-button-primary)] mb-2">January</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Target fieldwork start</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
                  <p className="text-2xl font-serif text-[var(--cq-button-primary)] mb-2">February</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Draft circulation</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
                  <p className="text-2xl font-serif text-[var(--cq-button-primary)] mb-2">Feb 28 / Mar 15</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Final issuance</p>
                </div>
              </div>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30 mb-6">
                <h4 className="font-semibold mb-4">Auditor Selection Criteria</h4>
                <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    Big Four or mid-market specialists with VC/PE experience
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    ASC 820 and carry/waterfall expertise
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    Cost range: $20k-$100k+ depending on complexity and entity count
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    Budget 8-10 week timeline with mini-Gantt and owner accountability
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h4 className="font-semibold mb-3">What Auditors Test</h4>
                <div className="grid sm:grid-cols-2 gap-3 text-sm text-[var(--cq-text-secondary)]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)]" />
                    Valuations (ASC 820)
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)]" />
                    Capital/carry mechanics
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)]" />
                    Expense classifications
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)]" />
                    Existence/rights verification
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)]" />
                    Related party transactions
                  </div>
                </div>
              </div>
            </section>

            {/* Communication Cadence */}
            <section id="communication-cadence" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Mail className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Monthly Communication Cadence
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Choose a cadence that matches your resources, then stick to it:
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
                  <Badge variant="secondary" className="mb-3">Option A</Badge>
                  <h4 className="font-semibold mb-2">Monthly Newsletter</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Formal one-page newsletter with portfolio KPIs, changes, and asks.
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <Badge variant="secondary" className="mb-3">Option B</Badge>
                  <h4 className="font-semibold mb-2">Casual Updates</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Two-paragraph casual email on notable events as they occur.
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <Badge variant="secondary" className="mb-3">Option C</Badge>
                  <h4 className="font-semibold mb-2">Quarterly + Annual</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Quarterly reports plus annual meeting only (if resource-constrained).
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                <p className="text-sm font-medium">
                  Consistency matters more than frequency. Pick a cadence and never miss a deadline.
                </p>
              </div>
            </section>

            {/* Regulatory Alignment */}
            <section id="regulatory-alignment" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Shield className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Regulatory Alignment
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30 mb-6">
                <h4 className="font-semibold mb-3">SEC Marketing Rule (206(4)-1)</h4>
                <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Net performance must be shown with equal prominence alongside gross for identical periods
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Maintain substantiation workpapers for all performance claims
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Disclose assumptions for hypothetical returns
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    Restrict appropriate-audience distribution per policies
                  </li>
                </ul>
              </div>
            </section>

            {/* Fund II Groundwork */}
            <section id="fund-ii-groundwork" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Users className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Fund II Groundwork
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Your Fund I reporting cadence directly impacts Fund II fundraising:
              </p>

              <div className="space-y-3 mb-6">
                {[
                  "Quarterly consistency plus 2-3 crisp case studies outweigh slogans",
                  "Predictable annual meeting + quarterly pack + year-end summary letter",
                  "Update third-party data (PitchBook/Crunchbase) post-close for allocator triangulation",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h4 className="font-semibold mb-4">LP Evaluation Criteria (Years 1-2)</h4>
                <div className="grid sm:grid-cols-2 gap-4 text-sm text-[var(--cq-text-secondary)]">
                  <div>
                    <p className="font-medium text-[var(--cq-text-primary)] mb-2">Timeliness & Accuracy</p>
                    <p>Fixed calendar, tie-outs, ILPA template integration, change logs</p>
                  </div>
                  <div>
                    <p className="font-medium text-[var(--cq-text-primary)] mb-2">Story Consistency</p>
                    <p>Management letter, financials, dashboards reconcile line-by-line</p>
                  </div>
                  <div>
                    <p className="font-medium text-[var(--cq-text-primary)] mb-2">Audit Readiness</p>
                    <p>Live PBC checklist, valuation memos per company, carry/waterfall pre-computed</p>
                  </div>
                  <div>
                    <p className="font-medium text-[var(--cq-text-primary)] mb-2">Comparative Context</p>
                    <p>Explain variance crisply, show DPI bridge, include catalyst outlook</p>
                  </div>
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
                <h3 className="font-semibold mb-2">Automate LP reporting</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ streamlines quarterly reports with automated data aggregation.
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
