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
  Lightbulb,
  Target,
  Users,
  AlertTriangle,
  FileText,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "bankable-thesis", title: "The Bankable Thesis Framework", level: 1 },
  { id: "why-you", title: "Why You?", level: 2 },
  { id: "why-now", title: "Why Now?", level: 2 },
  { id: "why-this-strategy", title: "Why This Strategy?", level: 2 },
  { id: "mandate-alignment", title: "Mandate Alignment with LP Priorities", level: 1 },
  { id: "spiky-theses", title: "Spiky vs. Generic Theses", level: 1 },
  { id: "working-session", title: "The 3-Question Working Session", level: 1 },
  { id: "validation", title: "Validation Checklist", level: 1 },
  { id: "common-mistakes", title: "Common Thesis Mistakes", level: 1 },
  { id: "thought-leadership", title: "Thought Leadership as Proof", level: 1 },
  { id: "case-studies", title: "Case Studies", level: 1 },
  { id: "sourcing-audit", title: "Sourcing Advantage Audit", level: 1 },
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

  const currentChapterIndex = 0
  const prevChapter = chapters[currentChapterIndex - 1] || null
  const nextChapter = chapters[currentChapterIndex + 1] || null

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero */}
      <section className="relative py-16 bg-[var(--cq-surface-secondary)]/30 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mb-6">
            <Link href="/resources" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Resources
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/resources/handbook" className="hover:text-[var(--cq-text-primary)] transition-colors">
              The Fund One Handbook
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[var(--cq-text-primary)]">Chapter 1</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 01
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            Defining Your Investment Thesis
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            A guide to crafting a &quot;bankable thesis&quot;—a specific, defensible investment strategy aligned with LP expectations that answers why you, why now, and why this strategy.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>15 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>13 sections</span>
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
                This chapter guides emerging fund managers in crafting a &quot;bankable thesis&quot;—a specific, defensible investment strategy aligned with LP expectations. The framework centers on three core questions: <strong>Why you? Why now? Why this strategy?</strong>
              </p>
            </section>

            {/* The Bankable Thesis Framework */}
            <section id="bankable-thesis" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Target className="w-8 h-8 text-[var(--cq-button-primary)]" />
                The &quot;Bankable Thesis&quot; Framework
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-8">
                A bankable thesis isn&apos;t just about having a good idea—it&apos;s about proving you can execute on it. LPs evaluate managers through a rigorous lens, looking for evidence of competitive advantage, market timing, and strategic focus.
              </p>

              {/* Why You */}
              <div id="why-you" className="scroll-mt-24 mb-10 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h3 className="font-semibold text-xl mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center text-sm font-bold">1</span>
                  Why You?
                </h3>
                <p className="text-[var(--cq-text-secondary)] mb-4">
                  Prove your competitive edge through documented access rather than future promises.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Quantify sourcing advantages</strong> by tracking introductions per month, first-meeting conversion rates, and diligence rates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Make attribution legible</strong> by presenting evidence of prior decision-making influence</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Establish clear governance structures</strong> with documented roles and responsibilities</span>
                  </li>
                </ul>
              </div>

              {/* Why Now */}
              <div id="why-now" className="scroll-mt-24 mb-10 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h3 className="font-semibold text-xl mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center text-sm font-bold">2</span>
                  Why Now?
                </h3>
                <p className="text-[var(--cq-text-secondary)] mb-4">
                  Position your thesis within current market realities.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Account for institutional selectivity</strong> and growing private-wealth channel interest</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Tie timing to tangible market catalysts</strong>—regulatory shifts, distribution changes, supply-chain redesigns</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Show your pipeline currently exploits</strong> these market conditions</span>
                  </li>
                </ul>
              </div>

              {/* Why This Strategy */}
              <div id="why-this-strategy" className="scroll-mt-24 mb-10 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h3 className="font-semibold text-xl mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center text-sm font-bold">3</span>
                  Why This Strategy?
                </h3>
                <p className="text-[var(--cq-text-secondary)] mb-4">
                  Constrain your focus to demonstrate expertise and repeatability.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Specific stage, geography, and 2-3 subsectors</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Deal sourcing mechanics</strong>—qualification screens and underwriting questions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Portfolio mathematics</strong>—check size, ownership targets, reserves, and velocity expectations</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Mandate Alignment */}
            <section id="mandate-alignment" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Users className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Mandate Alignment with LP Priorities
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-6">
                Understanding current allocation trends helps you position your thesis effectively:
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-[var(--cq-surface-secondary)]/50 border border-[var(--cq-stroke-primary)]">
                  <h4 className="font-semibold mb-2">Family Offices</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Maintain strong alternatives exposure alongside bonds and equities</p>
                </div>
                <div className="p-5 rounded-xl bg-[var(--cq-surface-secondary)]/50 border border-[var(--cq-stroke-primary)]">
                  <h4 className="font-semibold mb-2">Institutional LPs</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Emphasize track record, operational discipline, and co-invest capacity</p>
                </div>
                <div className="p-5 rounded-xl bg-[var(--cq-surface-secondary)]/50 border border-[var(--cq-stroke-primary)]">
                  <h4 className="font-semibold mb-2">All Investor Types</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Geopolitical resilience and scenario planning matter across the board</p>
                </div>
              </div>
            </section>

            {/* Spiky vs Generic */}
            <section id="spiky-theses" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Lightbulb className="w-8 h-8 text-[var(--cq-button-primary)]" />
                &quot;Spiky&quot; vs. Generic Theses
              </h2>
              <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
                <p className="text-[var(--cq-text-primary)] font-medium">
                  &quot;Spiky&quot; (focused) mandates outperform broad ones. Allocators prefer managers who demonstrate tight constraints and specific mechanics.
                </p>
              </div>
              <p className="text-[var(--cq-text-secondary)] mb-4">
                Allocators prefer managers who demonstrate:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--cq-text-secondary)]">Tight stage/geography/subsector constraints</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--cq-text-secondary)]">Specific founder profile targeting</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--cq-text-secondary)]">Transparent mechanics with conversion metrics</span>
                </li>
              </ul>
            </section>

            {/* Working Session */}
            <section id="working-session" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                The 3-Question Working Session
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-6">
                A structured half-day workshop guides partners through identifying key competitive advantages:
              </p>
              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">1. Unnatural Access Channels</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Document monthly intro counts and conversion rates from each channel</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">2. Asymmetric Underwriting Capabilities</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Questions answerable in week one that competitors cannot address</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">3. Post-Investment Value-Creation Playbooks</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Assigned owners, hours, and SLAs for portfolio company support</p>
                </div>
              </div>
            </section>

            {/* Validation Checklist */}
            <section id="validation" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FileText className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Validation Checklist
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-6">
                Before launching fundraising, validate these critical elements:
              </p>
              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>~80 founder conversations</strong> in your exact focus area (6-9 months)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>30-40% fit rate</strong> within mandate</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Conversion math</strong> supporting proposed fund size</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Third-party validation</strong> and diligence-ready materials</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Common Mistakes */}
            <section id="common-mistakes" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-amber-500" />
                Common Thesis Mistakes
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Overly broad mandates lacking focus",
                  "Experience misalignment—unproven attribution",
                  "Unsustainable sourcing relying on paid lists",
                  "Missing fund mathematics (check size, ownership, reserves)",
                  "Unsubstantiated impact claims",
                  "Non-standard reporting formats",
                ].map((mistake, i) => (
                  <div key={i} className="p-4 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
                    <p className="text-sm text-amber-800 dark:text-amber-200">{mistake}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Thought Leadership */}
            <section id="thought-leadership" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Thought Leadership as Proof
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-6">
                Publishing demonstrates operating discipline and accelerates LP diligence by showing repeatable process rather than rhetoric.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Monthly &quot;Seam Memos&quot;</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">1,000-1,500 words explaining specific bottlenecks and opportunities</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Quarterly Founder Playbooks</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Templates and timelines for common challenges</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">&quot;What We Won&apos;t Do&quot; Posts</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Clarifying mandate boundaries shows discipline</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Content Library</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Housing content with diligence materials linked</p>
                </div>
              </div>
            </section>

            {/* Case Studies */}
            <section id="case-studies" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Case Studies
              </h2>
              <div className="space-y-4">
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold text-lg mb-2">Raven Indigenous Capital Partners</h4>
                  <p className="text-[var(--cq-text-secondary)]">Indigenous-led access creating defensible sourcing advantage through community relationships and cultural alignment.</p>
                </div>
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold text-lg mb-2">The51</h4>
                  <p className="text-[var(--cq-text-secondary)]">Regional (Prairie) + gender-lens focus generating proprietary flow by combining geographic specialization with impact mandate.</p>
                </div>
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold text-lg mb-2">Amplify Capital</h4>
                  <p className="text-[var(--cq-text-secondary)]">Impact measurement integration differentiating sourcing and LP reporting through rigorous ESG frameworks.</p>
                </div>
              </div>
            </section>

            {/* Sourcing Audit */}
            <section id="sourcing-audit" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Sourcing Advantage Audit Structure
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-6">
                Document in slides and data-room exhibits:
              </p>
              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Named sourcing channels with monthly intro volumes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Five-factor qualification screens and hit rates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Actual conversion metrics (intro→meeting→diligence→term sheet)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Post-investment assets generating next-cycle deal flow</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">ILPA-aligned governance and reporting samples</span>
                  </li>
                </ul>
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
              {/* Table of Contents */}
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

              {/* Chapter List */}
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

              {/* CTA */}
              <div className="p-5 rounded-xl bg-[var(--cq-background-brand)] text-white">
                <h3 className="font-semibold mb-2">Need help with your thesis?</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ provides AI-powered tools to refine your investment thesis and connect with LPs.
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
