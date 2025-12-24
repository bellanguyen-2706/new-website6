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
  Calendar,
  FileText,
  Building2,
  Shield,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "countdown", title: "6-Week Pre-Close Countdown", level: 1 },
  { id: "legal-docs", title: "Legal Documentation", level: 1 },
  { id: "banking", title: "Banking & Capital Call Mechanics", level: 1 },
  { id: "aml-kyc", title: "AML/KYC Procedures", level: 1 },
  { id: "post-close", title: "Post-Close Operations", level: 1 },
  { id: "pitfalls", title: "Common Pitfalls", level: 1 },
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

  const currentChapterIndex = 9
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
            <span className="text-[var(--cq-text-primary)]">Chapter 10</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 10
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            The Final Close Checklist
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            A comprehensive guide to executing a smooth fund closing, covering the six weeks before close through post-close stabilization.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>12 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>7 sections</span>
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
                This chapter provides a comprehensive guide to executing a smooth fund closing, covering the six weeks before close through post-close stabilization. Institutional closing requires coordinated execution across legal, operations, compliance, and banking functions.
              </p>
            </section>

            {/* 6-Week Countdown */}
            <section id="countdown" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Calendar className="w-8 h-8 text-[var(--cq-button-primary)]" />
                The 6-Week Pre-Close Countdown
              </h2>

              <div className="space-y-6">
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 text-sm font-medium rounded bg-[var(--cq-button-primary)] text-white">Week -6 to -4</span>
                    <h4 className="font-semibold">Preparation Phase</h4>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Finalize LPA, PPM, and subscription documents</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Confirm fund administrator readiness</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Establish bank accounts</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Brief service providers</span>
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 text-sm font-medium rounded bg-[var(--cq-button-primary)] text-white">Week -3 to -1</span>
                    <h4 className="font-semibold">Final Execution</h4>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Circulate final documents to LPs</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Launch AML/KYC packages</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Confirm capital call amounts</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Schedule LP closing calls</span>
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 text-sm font-medium rounded bg-[var(--cq-button-primary)] text-white">Week 0</span>
                    <h4 className="font-semibold">Close Execution</h4>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Send capital call notices</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Complete AML/KYC verification</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Monitor incoming wires</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">Prepare Form D filings</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Legal Documentation */}
            <section id="legal-docs" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FileText className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Legal Documentation
              </h2>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">LPA (Limited Partnership Agreement)</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Establishes fund economics, governance, and expense policies</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">PPM (Private Placement Memorandum)</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Serves as the single source of truth for offering details and risk disclosure</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Subscription Documents</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Include investor questionnaires, tax forms, and eligibility representations</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Document Concordance</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Provides cross-references across key documents for consistency</p>
                </div>
              </div>
            </section>

            {/* Banking */}
            <section id="banking" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Building2 className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Banking & Capital Call Mechanics
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Operating Account</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">For fees and expenses with dual-approval requirements</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Capital-Call Sweep Account</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">For receiving LP wires with reconciliation controls</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Subscription Facility</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Bridges timing between commitments and deployments</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Governance Framework</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Documents facility guardrails and controls</p>
                </div>
              </div>
            </section>

            {/* AML/KYC */}
            <section id="aml-kyc" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Shield className="w-8 h-8 text-[var(--cq-button-primary)]" />
                AML/KYC Procedures
              </h2>

              <div className="p-4 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800 mb-6">
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  <strong>Note:</strong> FinCEN adviser rule effective January 1, 2028 — build policies now
                </p>
              </div>

              <div className="space-y-3">
                {[
                  "Risk assessment and documented policies",
                  "Identity verification and beneficial ownership collection",
                  "Source-of-funds documentation",
                  "Sanctions screening against OFAC and PEP lists",
                  "Documented exception handling procedures",
                  "Five-year record retention requirement",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Post-Close */}
            <section id="post-close" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Post-Close Operations (Days 1-30)
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Portal access activation</strong> with ILPA-mapped reporting templates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Form D filing</strong> within 15 days of first sale</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Initial capital call execution</strong> for management fees</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Investment Committee meeting</strong> on deployment strategy</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Common Pitfalls */}
            <section id="pitfalls" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-amber-500" />
                Common Pitfalls
              </h2>

              <div className="space-y-3">
                {[
                  "Closing prematurely before pipeline readiness",
                  "Incomplete AML/KYC or sanctions screening",
                  "Misaligned wire mechanics and reconciliation",
                  "Unclear side-letter and MFN policies",
                  "Inadequate LP communication",
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-800">
                    <p className="text-sm text-red-800 dark:text-red-200">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                <p className="text-[var(--cq-text-primary)] font-medium">
                  <strong>Key Takeaway:</strong> Institutional closing requires coordinated execution across legal, operations, compliance, and banking functions, with clear documentation and communication throughout.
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
                <h3 className="font-semibold mb-2">Close with confidence</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ streamlines closing operations with automated workflows.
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
