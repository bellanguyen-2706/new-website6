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
  Users,
  Building2,
  Briefcase,
  Landmark,
  TrendingUp,
  Target,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "archetypes", title: "Four Core LP Archetypes", level: 1 },
  { id: "family-offices", title: "Family Offices", level: 2 },
  { id: "fof", title: "Fund-of-Funds", level: 2 },
  { id: "hnwi", title: "High-Net-Worth Individuals", level: 2 },
  { id: "institutions", title: "Institutions", level: 2 },
  { id: "private-wealth", title: "Private Wealth Channel", level: 1 },
  { id: "anchor-strategy", title: "Anchor LP Strategy", level: 1 },
  { id: "targeting-mechanics", title: "Targeting Mechanics", level: 1 },
  { id: "compliance", title: "Compliance Notes", level: 1 },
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

  const currentChapterIndex = 6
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
            <span className="text-[var(--cq-text-primary)]">Chapter 7</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 07
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            LP Targeting 2025
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            A comprehensive guide to identifying and engaging Limited Partners (LPs) for first and second-time funds, matching your fund&apos;s story to appropriate LP archetypes.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>16 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>10 sections</span>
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
                Raising your first or second fund in 2025-2026 means matching your story to the right LP archetypes and sequencing outreach for speed. Family offices value agility and founder access, with decision cycles measured in quarters rather than years.
              </p>
            </section>

            {/* Four Core Archetypes */}
            <section id="archetypes" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Users className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Four Core LP Archetypes
              </h2>

              {/* Family Offices */}
              <div id="family-offices" className="scroll-mt-24 mb-8 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="w-6 h-6 text-[var(--cq-button-primary)]" />
                  <h3 className="font-semibold text-xl">1. Family Offices</h3>
                  <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">$50k–$250k typical</span>
                </div>

                <p className="text-[var(--cq-text-secondary)] mb-4">
                  Family offices prioritize specialist edge, visible sourcing engines, and customizable mandates.
                </p>

                <h4 className="font-medium mb-2">Three Decision-Making Constituencies:</h4>
                <div className="grid sm:grid-cols-3 gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <p className="text-sm font-medium">Wealth Creators</p>
                    <p className="text-xs text-[var(--cq-text-secondary)]">Capital preservation, governance</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <p className="text-sm font-medium">Gen 2/3</p>
                    <p className="text-xs text-[var(--cq-text-secondary)]">Themes, networks, playbooks</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <p className="text-sm font-medium">Professional Staff</p>
                    <p className="text-xs text-[var(--cq-text-secondary)]">ILPA documentation, calendars</p>
                  </div>
                </div>

                <p className="text-sm text-[var(--cq-text-secondary)]">
                  <strong>Timeline:</strong> 3-4 month diligence process
                </p>
              </div>

              {/* Fund-of-Funds */}
              <div id="fof" className="scroll-mt-24 mb-8 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <div className="flex items-center gap-3 mb-4">
                  <Briefcase className="w-6 h-6 text-[var(--cq-button-primary)]" />
                  <h3 className="font-semibold text-xl">2. Fund-of-Funds & EM Platforms</h3>
                  <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">$250k–$1M+</span>
                </div>

                <p className="text-[var(--cq-text-secondary)] mb-4">
                  These entities are &quot;set up to find, underwrite, and scale new managers.&quot;
                </p>

                <h4 className="font-medium mb-2">Key Expectations:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Attribution clarity with measurable sourcing wedges</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">ILPA-style reporting samples</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">One-page Sourcing Engine and detailed case studies</span>
                  </li>
                </ul>

                <p className="text-sm text-[var(--cq-text-secondary)] mt-4">
                  <strong>Timeline:</strong> 3-6 months if materials are complete
                </p>
              </div>

              {/* HNWIs */}
              <div id="hnwi" className="scroll-mt-24 mb-8 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-6 h-6 text-[var(--cq-button-primary)]" />
                  <h3 className="font-semibold text-xl">3. High-Net-Worth Individuals</h3>
                  <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">$25k–$100k via feeders</span>
                </div>

                <h4 className="font-medium mb-2">Three Useful Personas:</h4>
                <div className="space-y-2 mb-4">
                  <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <p className="text-sm"><strong>Operator-Angels:</strong> Seeking product proximity</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <p className="text-sm"><strong>Serial Allocators:</strong> Focused on pacing and co-invest access</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <p className="text-sm"><strong>RIA-Platform Clients:</strong> Want streamlined reporting</p>
                  </div>
                </div>

                <p className="text-sm text-[var(--cq-text-secondary)]">
                  Private-wealth platforms through RIAs lower minimums by aggregating smaller tickets into single feeders.
                </p>
              </div>

              {/* Institutions */}
              <div id="institutions" className="scroll-mt-24 mb-8 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <div className="flex items-center gap-3 mb-4">
                  <Landmark className="w-6 h-6 text-[var(--cq-button-primary)]" />
                  <h3 className="font-semibold text-xl">4. Institutions</h3>
                  <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">$1M+ • 12-24 month diligence</span>
                </div>

                <p className="text-[var(--cq-text-secondary)] mb-4">
                  Most institutions won&apos;t anchor first-time funds without prior relationships.
                </p>

                <h4 className="font-medium mb-2">&quot;Institutional-Ready&quot; Requirements:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Written governance policies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Named operating staff</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">ILPA-aligned reporting and controls evidence</span>
                  </li>
                </ul>

                <p className="text-sm text-[var(--cq-text-secondary)] mt-4">
                  DFIs specifically demand ESMS, anti-corruption frameworks, and impact reporting.
                </p>
              </div>
            </section>

            {/* Private Wealth */}
            <section id="private-wealth" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Private Wealth as a Growth Channel
              </h2>

              <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
                <p className="text-[var(--cq-text-primary)] font-medium text-lg mb-2">
                  Private wealth is the fastest-growing route into alternatives
                </p>
                <p className="text-[var(--cq-text-secondary)]">
                  Industry projections suggest wealth-channel alternatives AUM could reach <strong>$3.03T by 2029 (17% CAGR)</strong>.
                </p>
              </div>

              <p className="text-[var(--cq-text-secondary)]">
                EU ELTIF 2.0 reforms (effective January 2024 and October 2024) enable semi-liquid distribution through periodic-redemption mechanisms.
              </p>
            </section>

            {/* Anchor Strategy */}
            <section id="anchor-strategy" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Target className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Anchor LP Strategy
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Securing one to two anchors early validates your thesis and compresses others&apos; decision timelines.
              </p>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h4 className="font-semibold mb-3">Anchors Typically Seek:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Modest economics (early-bird fee reductions)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Co-invest priority</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Flexible side-letter terms</span>
                  </li>
                </ul>
                <p className="text-sm text-[var(--cq-text-secondary)] mt-4">
                  They become proof points for later LPs.
                </p>
              </div>
            </section>

            {/* Targeting Mechanics */}
            <section id="targeting-mechanics" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Targeting Mechanics
              </h2>

              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Database Tools</h4>
                  <ul className="space-y-1 text-sm text-[var(--cq-text-secondary)]">
                    <li>• FINTRX</li>
                    <li>• Preqin</li>
                    <li>• LinkedIn Sales Navigator</li>
                    <li>• 4Degrees</li>
                    <li>• Altss</li>
                  </ul>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Funnel Math</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Plan for <strong>200+ targets</strong> to achieve first-close goals. Current markets show single-digit conversion from first meeting to soft commit without anchors.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h4 className="font-semibold mb-3">Data-Room Essentials for All Archetypes</h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {[
                    "Attribution schedules",
                    "Sourcing-engine PDFs",
                    "ILPA-style reporting samples",
                    "FAQ documents (minimums, capital-call timing, tax)",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Compliance */}
            <section id="compliance" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Compliance & Regulatory Notes
              </h2>

              <div className="space-y-3">
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                  <p className="text-sm"><strong>Marketing Hygiene:</strong> Gross performance must be displayed with equal prominence to net figures</p>
                </div>
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                  <p className="text-sm"><strong>Tax Clarity:</strong> K-1 timing and PFIC/UBTI exposures should be clearly stated</p>
                </div>
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                  <p className="text-sm"><strong>Suitability:</strong> Risk factors and concentration caps require documentation for RIA placements</p>
                </div>
              </div>

              <div className="mt-8 p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                <p className="text-[var(--cq-text-primary)] font-medium">
                  <strong>Key Takeaway:</strong> Thoughtful sequencing—prioritizing family offices and FoFs for early closes while building proof for later institutional anchors—compresses time-to-first-close and reduces execution risk.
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
                <h3 className="font-semibold mb-2">Find your LPs</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ&apos;s database has 150K+ investor profiles to match with your fund.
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
