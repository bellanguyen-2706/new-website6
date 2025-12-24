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
  Target,
  MessageSquare,
  TrendingUp,
  FileText,
  Users,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "sales-process", title: "Treat It Like a Sales Process", level: 1 },
  { id: "mastering-pitch", title: "Mastering the Pitch", level: 1 },
  { id: "handling-no", title: "Handling \"No\"", level: 1 },
  { id: "building-momentum", title: "Building Momentum", level: 1 },
  { id: "anchor-mechanics", title: "Anchor LP Close Mechanics", level: 1 },
  { id: "side-letter", title: "Side-Letter Playbook", level: 1 },
  { id: "first-close-execution", title: "First Close Execution", level: 1 },
  { id: "common-mistakes", title: "Common Mistakes", level: 1 },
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

  const currentChapterIndex = 7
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
            <span className="text-[var(--cq-text-primary)]">Chapter 8</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 08
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            Running Your Fundraising Process
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            Executing a structured fundraising process as a disciplined sales operation, from CRM management to closing your first anchor LPs.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>22 min read</span>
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
                This chapter guides emerging asset managers through executing a structured fundraising process, treating it as a disciplined sales operation rather than a solicitation effort.
              </p>
            </section>

            {/* Sales Process */}
            <section id="sales-process" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Target className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Treat It Like a Sales Process
              </h2>

              <div className="space-y-6">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">CRM Implementation</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)] mb-3">
                    Use platforms like Pipedrive, HubSpot, or CapQ as your central information repository.
                  </p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    For each prospect, track: decision-maker details, AUM ranges, typical investment sizes, strategy mandates, regulatory classification, document versions, and compliance timelines (15-day SEC Form D filing requirement).
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Follow-up Cadence</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">Day 3</span>
                      <span className="text-sm text-[var(--cq-text-secondary)]">Recap with case examples</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">Day 10</span>
                      <span className="text-sm text-[var(--cq-text-secondary)]">Administrator/auditor scheduling</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">Day 21</span>
                      <span className="text-sm text-[var(--cq-text-secondary)]">Side-letter terms and close timelines</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">Monthly</span>
                      <span className="text-sm text-[var(--cq-text-secondary)]">Pipeline updates</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Status Tracking Categories</h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {[
                      { status: "Interested", desc: "Initial meeting confirmed" },
                      { status: "Diligence", desc: "Room access granted" },
                      { status: "Soft Circle", desc: "Amount and target close documented" },
                      { status: "Negotiating", desc: "Documentation under review" },
                      { status: "Committed", desc: "Papers signed or IC-approved" },
                    ].map((item, i) => (
                      <div key={i} className="p-2 rounded bg-[var(--cq-surface-secondary)]/50">
                        <p className="text-sm"><strong>{item.status}:</strong> {item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Mastering the Pitch */}
            <section id="mastering-pitch" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <MessageSquare className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Mastering the Pitch
              </h2>

              <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
                <p className="text-[var(--cq-text-primary)] font-medium">
                  Open with a concise thesis statement, then follow a three-act framework: &quot;why you,&quot; &quot;why now,&quot; and &quot;why this strategy.&quot;
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">&quot;Why You&quot; Narrative Components</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Owned access channels with specific community names and monthly volume metrics</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Underwriting asymmetry through documented checklists and win-rate improvements</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Post-investment operating cadence with named accountability</span>
                    </li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Execution Proof</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Sourcing funnel metrics (intros to conversions)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Underwriting quality controls with kill-criteria</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Portfolio math with realistic loss distributions</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">DPI paths showing distribution mechanics</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Handling No */}
            <section id="handling-no" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Handling &quot;No&quot;
              </h2>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Precision Translation</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Conduct brief clarification conversations to determine whether the objection concerns timing, missing documentation, fund sizing, or specific policy areas. <strong>Most rejections indicate &quot;not now&quot; rather than permanent disinterest.</strong>
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Feedback-to-Specs Conversion</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Treat objections as product requirements. If multiple prospects flag expense allocation, publish detailed decision trees. If valuation cadence raises concerns, provide frequency standards and sample memos.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Nurture Strategy</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Quarterly ILPA-style updates showing portfolio activity</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Monthly sector memos identifying solved problems</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Quarterly policy updates</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Building Momentum */}
            <section id="building-momentum" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Building Momentum
              </h2>

              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background mb-6">
                <h4 className="font-semibold mb-3">Anchor Strategy</h4>
                <p className="text-sm text-[var(--cq-text-secondary)] mb-3">
                  Target 6-8 realistic anchor candidates initially, aiming to close 2-3 within the first 3-4 months.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Time-bounded early-bird fee reductions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Documented co-invest priority</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">Clean side-letter structures</span>
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h4 className="font-semibold mb-3">Communication Timeline</h4>
                <div className="space-y-2">
                  {[
                    { time: "T-28", action: "Announce first-close window with factsheet" },
                    { time: "T-21", action: "Publish updated FAQs and policy upgrades" },
                    { time: "T-14", action: "Share operator case study" },
                    { time: "T-7", action: "Confirm wiring and equalization logistics" },
                    { time: "Close", action: "Private notification of capital closing" },
                    { time: "T+7-30", action: "Distribute reporting sample and log new prospects" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="px-2 py-1 text-xs font-mono font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] w-16 text-center">{item.time}</span>
                      <span className="text-sm text-[var(--cq-text-secondary)]">{item.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Anchor Mechanics */}
            <section id="anchor-mechanics" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Users className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Anchor LP Close Mechanics
              </h2>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Timeline Architecture</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Target anchor closings within 2-3 weeks of each other across months 3-4. Parallel diligence processes compress timelines. First anchor signatures create momentum through social-proof effects.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-3">Negotiation Framework</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)] mb-3">
                    Anchors prioritize clarity and speed over exotic terms. Standard offerings include:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Time-bounded early-bird fee reductions (e.g., 1.75% vs. 2.0%)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Co-invest priority with published eligibility rules</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">LPAC observer seats with transparent calendar</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Side-Letter Playbook */}
            <section id="side-letter" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FileText className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Side-Letter Playbook
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Side letters customize terms for individual LPs while maintaining fund cohesion. Key principles:
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mb-2" />
                  <p className="text-sm text-[var(--cq-text-secondary)]">Use standard templates for common requests</p>
                </div>
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mb-2" />
                  <p className="text-sm text-[var(--cq-text-secondary)]">Strict operational feasibility checks</p>
                </div>
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mb-2" />
                  <p className="text-sm text-[var(--cq-text-secondary)]">Fund-finance compatibility verification</p>
                </div>
                <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mb-2" />
                  <p className="text-sm text-[var(--cq-text-secondary)]">Document in tracker paired with MFN policy</p>
                </div>
              </div>
            </section>

            {/* First Close Execution */}
            <section id="first-close-execution" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                First Close Execution (Final 4 Weeks)
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h4 className="font-semibold mb-4">Coordination Checklist</h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h5 className="font-medium text-sm mb-2">Legal</h5>
                    <p className="text-xs text-[var(--cq-text-secondary)]">PPM finalized, side-letter forms cleared</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h5 className="font-medium text-sm mb-2">Admin</h5>
                    <p className="text-xs text-[var(--cq-text-secondary)]">Service agreements signed, equalization calculator ready</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h5 className="font-medium text-sm mb-2">Banking</h5>
                    <p className="text-xs text-[var(--cq-text-secondary)]">Wire test completed, signatories authorized</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h5 className="font-medium text-sm mb-2">Regulatory</h5>
                    <p className="text-xs text-[var(--cq-text-secondary)]">Form D timing tracked, state notices scheduled</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Common Mistakes */}
            <section id="common-mistakes" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-amber-500" />
                Common Mistakes
              </h2>

              <div className="space-y-3">
                {[
                  { title: "Rushing Before Pipeline Maturity", desc: "Ensure 3-5 investment-ready memos exist before first-close marketing" },
                  { title: "Messaging Inconsistency", desc: "Maintain a frozen Master DDQ mapped to ILPA standards with change log" },
                  { title: "Missed Follow-ups", desc: "Set CRM SLAs: 4-hour meeting recaps, 48-hour Q&A turnaround" },
                  { title: "Over-promised Performance", desc: "Publish realistic pacing ranges, reserves policies, and loss-ratio assumptions" },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
                    <p className="font-medium text-amber-800 dark:text-amber-200 mb-1">{item.title}</p>
                    <p className="text-sm text-amber-700 dark:text-amber-300">{item.desc}</p>
                  </div>
                ))}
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
                <h3 className="font-semibold mb-2">Streamline your raise</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ provides CRM, pipeline tracking, and LP management tools.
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
