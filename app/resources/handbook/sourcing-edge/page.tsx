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
  Network,
  Lightbulb,
  Cog,
  Bot,
  Shield,
  FileCheck,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "sourcing-advantage", title: "The Sourcing Advantage", level: 1 },
  { id: "three-moats", title: "Three Core Sourcing Moats", level: 1 },
  { id: "moat-network", title: "Moat #1: The Network", level: 2 },
  { id: "moat-insight", title: "Moat #2: The Insight", level: 2 },
  { id: "moat-process", title: "Moat #3: The Process", level: 2 },
  { id: "ai-workflow", title: "AI Workflow Integration", level: 1 },
  { id: "operational-excellence", title: "Operational Excellence", level: 1 },
  { id: "checklist", title: "Emerging Manager Checklist", level: 1 },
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

  const currentChapterIndex = 1
  const prevChapter = chapters[currentChapterIndex - 1]
  const nextChapter = chapters[currentChapterIndex + 1]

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
            <span className="text-[var(--cq-text-primary)]">Chapter 2</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 02
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            Building Your Sourcing Edge
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            How to construct repeatable deal-sourcing systems that create competitive advantages. Founders prefer managers offering speed, access, and genuine help over spray-and-pray outreach.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>18 min read</span>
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
                This chapter teaches emerging fund managers how to construct repeatable deal-sourcing systems that create competitive advantages. The core thesis: <strong>founders prefer managers offering speed, access, and genuine help over spray-and-pray outreach.</strong>
              </p>
            </section>

            {/* Sourcing Advantage */}
            <section id="sourcing-advantage" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Network className="w-8 h-8 text-[var(--cq-button-primary)]" />
                The Sourcing Advantage
              </h2>

              <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
                <p className="text-[var(--cq-text-primary)] font-medium">
                  &quot;LPs translate this into a single screening question: Do you have unfair access, and can you prove it?&quot;
                </p>
              </div>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Success requires demonstrable, measurable sourcing capabilities:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--cq-text-secondary)]"><strong>Measurable sourcing channels</strong> (operators, accelerators, angels, CVCs, universities)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--cq-text-secondary)]"><strong>Conversion tracking</strong> from intro through investment</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--cq-text-secondary)]"><strong>Documented sourcing velocity</strong> and speed</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--cq-text-secondary)]"><strong>Transparent deal logs</strong> explaining pass reasons</span>
                </li>
              </ul>
            </section>

            {/* Three Core Sourcing Moats */}
            <section id="three-moats" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Three Core Sourcing Moats
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-8">
                Building defensible sourcing requires establishing moats across three dimensions: network, insight, and process.
              </p>

              {/* Moat 1: Network */}
              <div id="moat-network" className="scroll-mt-24 mb-10 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h3 className="font-semibold text-xl mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center text-sm font-bold">1</span>
                  Moat #1: The Network
                </h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Operator Bench</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Assign quota-carrying roles to domain experts with light SLAs (one roundtable/quarter, two reference calls/month)</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Accelerator Coverage</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Map batches, track post-demo engagement, document program scorecards</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Angel Syndicates</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Monthly outreach with tracked referral links and quick feedback loops</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">CVC Relationships</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Quarterly pipeline syncs with co-invest protocols</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">University Labs</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Assigned partner ownership with monthly office hours</p>
                  </div>
                </div>
              </div>

              {/* Moat 2: Insight */}
              <div id="moat-insight" className="scroll-mt-24 mb-10 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h3 className="font-semibold text-xl mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center text-sm font-bold">2</span>
                  Moat #2: The Insight
                </h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Market Thesis</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Counter-arguments and 5-day validation plans for each thesis</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Monthly Memo Publishing</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Specific seams with data, compliance details driving thought leadership</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Question Bank</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">8-12 queries answerable within five days that differentiate your diligence</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Advisor Moments</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Tracked in CRM (repeat consultations, KPI reviews, buyer intros)</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Insight-to-Sourcing Loop</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Connecting published theses to warm introductions</p>
                  </div>
                </div>
              </div>

              {/* Moat 3: Process */}
              <div id="moat-process" className="scroll-mt-24 mb-10 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h3 className="font-semibold text-xl mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center text-sm font-bold">3</span>
                  Moat #3: The Process
                </h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Deal Log</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Every company reviewed with source, pass reason coded from tight categories</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Channel Attribution</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Tag origin (operator, accelerator, angel, CVC, university, content, portfolio, banker)</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Pipeline Tiers</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Dated next actions and blocking questions for each opportunity</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Velocity SLAs</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">8-12 weeks for new themes; 4-6 weeks for mapped seams</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">IC Gates</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Screen → Diligence → IC1 (with 2-page memo) → IC2 (sources/uses + plan)</p>
                  </div>
                </div>
              </div>
            </section>

            {/* AI Workflow Integration */}
            <section id="ai-workflow" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Bot className="w-8 h-8 text-[var(--cq-button-primary)]" />
                AI Workflow Integration
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-6">
                Recommendations for integrating AI tools into your sourcing and diligence workflows:
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">AI SOP</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Data policies, human-in-loop rules, and prompt versioning</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Research Co-pilot</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Founder sourcing, signal detection, and diligence memo drafting</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Portfolio KPI Collection</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Feeding LP comms and founder enablement playbooks</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Data Room Governance</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">PII scrubbing and access controls</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background sm:col-span-2">
                  <h4 className="font-semibold mb-2">Monthly Red-Team Testing</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Test for hallucinations and data leaks regularly</p>
                </div>
              </div>
            </section>

            {/* Operational Excellence */}
            <section id="operational-excellence" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Shield className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Operational Excellence
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-6">
                Standards across key operational areas that LPs will evaluate:
              </p>
              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">AML/KYC</span>
                  </h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Document collection (3-5 days), screening (24-48 hours), exceptions (72 hours)</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">Cybersecurity</span>
                  </h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">SAML/SSO, MFA, DLP, vendor audits, annual penetration tests</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">Valuation</span>
                  </h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Published policy with frequency, methods by instrument, challenge process</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">Conflicts</span>
                  </h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Co-invest allocation tree, disclosure triggers, LPAC notification templates</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">Reporting</span>
                  </h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Monthly dashboard (MRR, margin, runway, hiring, churn); quarterly ILPA-aligned packs</p>
                </div>
              </div>
            </section>

            {/* Emerging Manager Checklist */}
            <section id="checklist" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FileCheck className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Emerging Manager Checklist
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-6">
                Key deliverables to complete before fundraising:
              </p>
              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>3–5 page sourcing OS</strong> defining lead vs. referral vs. inbound</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Quarterly channel conversion</strong> and velocity reports</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Deal log with 100+ companies</strong> tagged by source and coded pass reasons</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>One-pagers on AML/KYC, valuation, conflicts, cybersecurity</strong> with sample memos</span>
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
                <h3 className="font-semibold mb-2">Build your sourcing engine</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ helps you track and optimize your deal sourcing with AI-powered tools.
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
