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
  FolderOpen,
  Users,
  Target,
  BarChart3,
  FileText,
  Shield,
  Lock,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "data-room-index", title: "The Data Room Index", level: 1 },
  { id: "track-record", title: "Attributable Track Record", level: 1 },
  { id: "ddq", title: "DDQ Deep Dive", level: 1 },
  { id: "ilpa", title: "ILPA Reporting Template v2.0", level: 1 },
  { id: "security", title: "Security & Compliance", level: 1 },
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

const dataRoomSections = [
  { num: "00", title: "Executive Summary", desc: "One-pager with thesis, fund size, fees, team, operating calendar" },
  { num: "01", title: "Team & Governance", desc: "Partner bios, IC charters, ownership structures, governance matrices" },
  { num: "02", title: "Strategy & Pipeline", desc: "Sourcing mechanics, Day-5 Pack, risk frameworks, value-creation playbook" },
  { num: "03", title: "Track Record", desc: "Deal attribution, sourcing owner, diligence leads, net/gross performance" },
  { num: "04", title: "Policies", desc: "Valuation, conflicts, side-letters, cybersecurity governance" },
  { num: "05", title: "Service Providers", desc: "Administrator scope, auditor thresholds, legal counsel, SLAs" },
  { num: "06", title: "Legal Docs", desc: "PPM/LPA drafts, side-letter templates, regulatory exhibits" },
  { num: "07", title: "Reporting Samples", desc: "ILPA v2.0 quarterly reports, capital accounts, K-1 layouts" },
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

  const currentChapterIndex = 5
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
            <span className="text-[var(--cq-text-primary)]">Chapter 6</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 06
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            2025 LP Data Room Preparation
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            Structuring a professional data room that demonstrates credibility, governance, and operational readiness to limited partners using ILPA-standard formats.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>18 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>6 sections</span>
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
                This chapter guides emerging fund managers in structuring a professional data room that demonstrates credibility, governance, and operational readiness to limited partners (LPs). An ILPA-mapped data room signals operational maturity and reduces LP diligence cycles.
              </p>
            </section>

            {/* Data Room Index */}
            <section id="data-room-index" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FolderOpen className="w-8 h-8 text-[var(--cq-button-primary)]" />
                The Data Room Index: 7 Core Sections
              </h2>

              <div className="space-y-4">
                {dataRoomSections.map((section, i) => (
                  <div key={i} className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 transition-colors">
                    <div className="flex items-start gap-4">
                      <span className="px-3 py-1 text-sm font-mono font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">
                        {section.num}
                      </span>
                      <div>
                        <h4 className="font-semibold mb-1">{section.title}</h4>
                        <p className="text-sm text-[var(--cq-text-secondary)]">{section.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Track Record */}
            <section id="track-record" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <BarChart3 className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Attributable Track Record Storytelling
              </h2>

              <div className="space-y-6">
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                  <h3 className="font-semibold text-lg mb-4">Angel Portfolios</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">Split deals into lead and participate roles, explaining your thesis edge</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">Document interventions with dates</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">For each company, capture diligence depth, specific actions, and measurable outcomes</span>
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                  <h3 className="font-semibold text-lg mb-4">Prior Fund Experience</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">Attribution letters from former partners detailing your role in sourcing and diligence</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">IC memos, board minutes, and pre-cleared reference contacts</span>
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                  <h3 className="font-semibold text-lg mb-4">Mock Portfolios (Light Track Records)</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">Demonstrate repeatable process through 2–3 full IC-caliber investment memos</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">Include unit economics, risk frameworks, and clear pass/proceed reasoning</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* DDQ */}
            <section id="ddq" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FileText className="w-8 h-8 text-[var(--cq-button-primary)]" />
                DDQ (Data Room Questionnaire) Deep Dive
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Map responses to ILPA&apos;s standardized sections:
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {[
                  "Organization & Governance",
                  "Investment Strategy",
                  "Process & Risk",
                  "Valuation",
                  "Fees & Expenses",
                  "Liquidity & Lines",
                  "Service-Provider Oversight",
                  "Compliance/ESG/Cyber",
                ].map((item, i) => (
                  <div key={i} className="p-3 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <p className="text-sm font-medium">{item}</p>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800 mb-6">
                <h4 className="font-semibold mb-3 text-amber-800 dark:text-amber-200">Yellow Flags for Emerging Managers</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-amber-600 dark:text-amber-400">•</span>
                    <span className="text-sm text-amber-800 dark:text-amber-200"><strong>Unclear valuation cadence</strong> — require a written policy with sample memos</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-amber-600 dark:text-amber-400">•</span>
                    <span className="text-sm text-amber-800 dark:text-amber-200"><strong>Thin operations benches</strong> — document admin SOW with named contacts</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-amber-600 dark:text-amber-400">•</span>
                    <span className="text-sm text-amber-800 dark:text-amber-200"><strong>Vague conflict resolution</strong> — create a decision tree with approval workflows</span>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h4 className="font-semibold mb-2">Response Library</h4>
                <p className="text-sm text-[var(--cq-text-secondary)]">
                  Build approved 100–250 word answers linked to supporting policies and evidence, maintaining short and long versions for different LP portal formats.
                </p>
              </div>
            </section>

            {/* ILPA Reporting */}
            <section id="ilpa" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                ILPA Reporting Template v2.0 Alignment
              </h2>

              <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
                <p className="text-[var(--cq-text-primary)] font-medium">
                  ILPA&apos;s updated Reporting Template v2.0 (January 2025) is now the go-forward standard for funds commencing operations on or after January 1, 2026.
                </p>
              </div>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                The template expands data fields and clarifies definitions to reduce cross-manager comparison friction.
              </p>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Implementation Steps</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Commit explicitly to v2.0 in your Executive Summary</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Include populated quarterly report samples using v2.0 fields</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Map your legal documents&apos; terminology to ILPA Principles 3.0 language</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Security */}
            <section id="security" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Lock className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Security & Compliance
              </h2>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-4">VDR Selection Criteria</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Two-factor authentication</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Granular permissions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Watermarking</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Exportable access logs</span>
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-4">Access Management</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Tiered access (pre-NDA and post-NDA folders)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Simple access register</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h4 className="font-semibold mb-3">Cybersecurity Governance</h4>
                <p className="text-sm text-[var(--cq-text-secondary)]">
                  Document policy ownership, third-party vendor oversight, encryption standards, backup cadences, and incident response timelines with documented tabletop exercises.
                </p>
              </div>

              <div className="mt-8 p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                <p className="text-[var(--cq-text-primary)] font-medium">
                  <strong>Key Takeaway:</strong> An ILPA-mapped data room with consistent vocabulary, repeatable processes, and auditable track record attribution signals operational maturity and reduces LP diligence cycles by enabling direct comparison to familiar standards.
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
                <h3 className="font-semibold mb-2">Build your data room</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ provides secure, ILPA-compliant data rooms for your fundraise.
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
