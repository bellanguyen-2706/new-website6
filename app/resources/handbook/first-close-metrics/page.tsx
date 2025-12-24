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
  BarChart3,
  Target,
  Users,
  TrendingUp,
  Calendar,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "working-funnel", title: "The Working Funnel", level: 1 },
  { id: "conversion-benchmarks", title: "Conversion Benchmarks", level: 1 },
  { id: "timeline-realities", title: "Timeline by LP Type", level: 1 },
  { id: "close-types", title: "Single vs. Rolling Closes", level: 1 },
  { id: "fomo-strategy", title: "FOMO Strategy", level: 1 },
  { id: "readiness-checklist", title: "Readiness Checklist", level: 1 },
  { id: "secondaries", title: "Secondaries Awareness", level: 1 },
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

  const currentChapterIndex = 8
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
            <span className="text-[var(--cq-text-primary)]">Chapter 9</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 09
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            First Close: Funnel & Metrics
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            Fundraising strategy for achieving a $25M first close by Month 4 on a $75M fund target—funnel mathematics, conversion benchmarks, and momentum strategies.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>14 min read</span>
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
                This chapter addresses fundraising strategy for achieving a $25M first close by Month 4 on a $75M fund target. The central thesis: parallel LP engagement, documented process readiness, anchors that create momentum, and transparent deal deployment compress decision cycles.
              </p>
            </section>

            {/* Working Funnel */}
            <section id="working-funnel" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <BarChart3 className="w-8 h-8 text-[var(--cq-button-primary)]" />
                The Working Funnel
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                The recommended progression from 200 sourced prospects to $25M+ first close:
              </p>

              <div className="space-y-3">
                {[
                  { stage: "Top-of-funnel", value: "~200", desc: "Sourced LP prospects" },
                  { stage: "Qualified", value: "~80", desc: "Mandate fit, check capacity screening" },
                  { stage: "First meetings", value: "~35", desc: "17.5% conversion" },
                  { stage: "Deep diligence", value: "~20", desc: "57% of first meetings" },
                  { stage: "Soft circles", value: "~10", desc: "50% of diligence" },
                  { stage: "Anchors", value: "3–5", desc: "$12-15M representation" },
                  { stage: "First close target", value: "$25M+", desc: "" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <span className="px-3 py-2 text-lg font-mono font-bold rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] min-w-[80px] text-center">
                      {item.value}
                    </span>
                    <div>
                      <p className="font-medium">{item.stage}</p>
                      {item.desc && <p className="text-sm text-[var(--cq-text-secondary)]">{item.desc}</p>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-lg bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                <p className="text-sm font-medium">
                  Treat this as a manufacturing process with weekly activity quotas tracked in your CRM.
                </p>
              </div>
            </section>

            {/* Conversion Benchmarks */}
            <section id="conversion-benchmarks" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Conversion Benchmarks
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Research-backed insights on warm introductions:
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">84%</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">of B2B decision makers report their buying process starts with a referral</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">3-5x</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">higher conversion from referrals than cold outreach</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">92%</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">of business buyers trust referrals from colleagues</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">2-10x</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">more effective than paid advertising (word-of-mouth)</p>
                </div>
              </div>
            </section>

            {/* Timeline Realities */}
            <section id="timeline-realities" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Calendar className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Timeline Realities by LP Type
              </h2>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    <span className="font-medium">Family Offices</span>
                  </div>
                  <span className="px-3 py-1 text-sm rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">3-9 months</span>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    <span className="font-medium">Fund-of-Funds & EM Platforms</span>
                  </div>
                  <span className="px-3 py-1 text-sm rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">2-6 months</span>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    <span className="font-medium">Institutions (Endowments, Pensions)</span>
                  </div>
                  <span className="px-3 py-1 text-sm rounded bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">12-24+ months</span>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                <p className="text-sm font-medium">
                  Parallel processing across LP categories is recommended over serial approaches.
                </p>
              </div>
            </section>

            {/* Close Types */}
            <section id="close-types" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Single vs. Rolling Closes
              </h2>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Single Close</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Works with pre-wired LP bases; simpler but risks bottlenecks if late investors delay.
                  </p>
                </div>
                <div className="p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
                  <h4 className="font-semibold mb-3">Rolling/Subsequent Closes</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    <strong>Now standard for emerging managers.</strong> Allows later investors to join at economic parity through equalization from original close date.
                  </p>
                </div>
              </div>
            </section>

            {/* FOMO Strategy */}
            <section id="fomo-strategy" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                FOMO Strategy
              </h2>

              <div className="space-y-3">
                {[
                  "Share anchor commitments transparently (with permission)",
                  "Announce soft circles at conferences and investor events",
                  "Use \"Five family offices committed\" language factually",
                  "Maintain 506(b) compliance (no public offers) or verify accreditation for 506(c)",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Readiness Checklist */}
            <section id="readiness-checklist" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                First Close Readiness Checklist
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>25-35%</strong> hard-circled or IC-approved</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>2+ referenceable anchors</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>3-5 deal investments</strong> queued for near-term deployment</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Service providers coordinated</strong> (admin, audit, banking)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Finalized subscription documents</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Optional:</strong> co-invest process, side-letter standards, sample quarterly report</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Secondaries Awareness */}
            <section id="secondaries" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Secondaries Awareness
              </h2>

              <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
                <p className="text-[var(--cq-text-primary)] font-medium">
                  The 2024 secondaries market reached record <strong>$150–$165B volume</strong>. LPs now expect GPs to address liquidity considerations even for Fund I.
                </p>
              </div>

              <p className="text-[var(--cq-text-secondary)] mb-4">
                LPs now expect GPs to address:
              </p>

              <div className="space-y-3">
                {[
                  "Continuation fund triggers and governance",
                  "LPAC approval thresholds and fairness opinions",
                  "Valuation methodology and LP disclosure timelines",
                  "Wind-down policy and tail-asset management",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>

              <p className="text-sm text-[var(--cq-text-secondary)] mt-6">
                A clear secondaries stance signals operational maturity even for Fund I.
              </p>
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
                <h3 className="font-semibold mb-2">Track your metrics</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ provides real-time funnel analytics and conversion tracking.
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
