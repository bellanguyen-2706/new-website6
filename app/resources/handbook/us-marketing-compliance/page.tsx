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
  Shield,
  AlertTriangle,
  FileText,
  BarChart3,
  Quote,
  Folder,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "landscape", title: "The Landscape Shift", level: 1 },
  { id: "performance", title: "Performance Presentation Rules", level: 1 },
  { id: "testimonials", title: "Testimonials & Third-Party Ratings", level: 1 },
  { id: "case-studies", title: "Case Studies & Track Record", level: 1 },
  { id: "books-records", title: "Rule 204-2 Books & Records", level: 1 },
  { id: "red-flags", title: "Red Flags", level: 1 },
  { id: "playbook", title: "Practical Compliance Playbook", level: 1 },
  { id: "eu-parallels", title: "EU Parallels (MiFID II/ESMA)", level: 1 },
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

  const currentChapterIndex = 3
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
            <span className="text-[var(--cq-text-primary)]">Chapter 4</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 04
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            US Marketing Rules & SEC Compliance
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            Understanding the SEC Marketing Rule (Advisers Act Rule 206(4)-1) and practical compliance for emerging asset managers raising Fund I or II in 2025-2026.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>15 min read</span>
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
                This chapter addresses the SEC Marketing Rule and practical compliance for emerging asset managers. Building compliance infrastructure treating marketing materials as regulatory filings enables faster fundraising and exam readiness.
              </p>
            </section>

            {/* Landscape Shift */}
            <section id="landscape" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Shield className="w-8 h-8 text-[var(--cq-button-primary)]" />
                The Landscape Shift
              </h2>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Private Fund Adviser Rules</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Vacated by the Fifth Circuit on June 5, 2024; the SEC chose not to seek rehearing. Managers should maintain operational infrastructure voluntarily rather than per regulatory mandate.</p>
                </div>
                <div className="p-5 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
                  <h4 className="font-semibold mb-2 text-amber-800 dark:text-amber-200">Marketing Rule Status</h4>
                  <p className="text-sm text-amber-800 dark:text-amber-200">Fully effective since November 2022 and a <strong>top SEC examination priority</strong>. The Division of Examinations flagged recurring deficiencies in April 2024.</p>
                </div>
                <div className="p-5 rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-800">
                  <h4 className="font-semibold mb-2 text-red-800 dark:text-red-200">Enforcement Activity</h4>
                  <p className="text-sm text-red-800 dark:text-red-200">September 2024 coordinated sweep charged nine RIAs with Marketing Rule violations, signaling continued scrutiny.</p>
                </div>
              </div>
            </section>

            {/* Performance Presentation */}
            <section id="performance" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <BarChart3 className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Performance Presentation Rules
              </h2>

              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Gross vs. Net Parity</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Net must appear alongside gross for identical periods and methods with <strong>equal prominence</strong> (same slide, font size, visual placement).</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Composites & Carve-outs</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Create a 2-3 page Composite Methodology Memo documenting inclusion/exclusion rules, weighting approaches, and netting assumptions.</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Hypothetical Performance</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Must include clear watermarks, assumptions, limitations, and restricted distribution (e.g., LP prospects only, not public websites).</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Benchmarks</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Verify appropriateness and disclose material differences; maintain one-page Benchmark Selection Memos.</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Material Modifications</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Split pre-/post-change periods and explain strategy shifts.</p>
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section id="testimonials" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Quote className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Testimonials & Third-Party Ratings
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Managers must disclose the following when using testimonials or ratings:
              </p>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Client/investor status of promoters</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Compensation and conflicts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Rating criteria and time periods</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Avoid cherry-picking without context or representativeness explanation</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Case Studies */}
            <section id="case-studies" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <FileText className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Case Studies & Track Record
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Selection Discipline</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Define before writing (e.g., &quot;one win, base, loss&quot;)</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Separate Labeling</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Distinguish angel vs. fund outcomes clearly</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Gross or Net</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">Specify at deal level with clear methodology</p>
                </div>
                <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Template Usage</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">One-page per deal with clear data sources</p>
                </div>
              </div>
            </section>

            {/* Books & Records */}
            <section id="books-records" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <Folder className="w-8 h-8 text-[var(--cq-button-primary)]" />
                Rule 204-2 Books & Records
              </h2>

              <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
                <p className="text-[var(--cq-text-primary)] font-medium">
                  Retain for five years (first two years in principal office):
                </p>
              </div>

              <div className="space-y-3">
                {[
                  "Performance workpapers with visible formulas",
                  "Composite methodology memos",
                  "Hypothetical performance models and change logs",
                  "Benchmark selection documentation",
                  "Testimonial/ratings packets with consents and conflicts",
                  "Marketing approval workflows and distribution lists",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Red Flags */}
            <section id="red-flags" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-amber-500" />
                Red Flags
              </h2>

              <div className="space-y-3">
                {[
                  "Gross IRR/MOIC in bold with net relegated to footnotes",
                  "Hypothetical performance lacking labels or audience controls",
                  "Case studies showing only winners without context",
                  "Testimonials or ratings missing required disclosures",
                  "Inability to produce substantiation within hours",
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-800">
                    <p className="text-sm text-red-800 dark:text-red-200">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Playbook */}
            <section id="playbook" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                Practical Compliance Playbook
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Seven-piece toolkit implementable within one week:
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { num: "1", title: "Performance Compliance Memo", desc: "4-6 pages covering all presentation rules" },
                  { num: "2", title: "Benchmark Selection Memo", desc: "One per index with appropriateness rationale" },
                  { num: "3", title: "Marketing Review SOP", desc: "Gross/net checks and approval workflow" },
                  { num: "4", title: "Testimonial & Rating Packets", desc: "Consents, disclosures, and conflicts" },
                  { num: "5", title: "Case Study Methodology Note", desc: "Selection criteria and presentation rules" },
                  { num: "6", title: "Hypothetical Performance Controls", desc: "Watermarks, audience restrictions, assumptions" },
                  { num: "7", title: "Documentation Workflow", desc: "Approval and retention procedures" },
                ].map((item, i) => (
                  <div key={i} className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-6 h-6 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center text-xs font-bold">{item.num}</span>
                      <h4 className="font-semibold">{item.title}</h4>
                    </div>
                    <p className="text-sm text-[var(--cq-text-secondary)]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* EU Parallels */}
            <section id="eu-parallels" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6">
                EU Parallels (MiFID II/ESMA)
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                For cross-border managers:
              </p>

              <div className="space-y-3">
                {[
                  "Ensure communications are \"fair, clear and not misleading\"",
                  "Document performance comparators with appropriateness rationale",
                  "Substantiate ESG/sustainability claims with evidence",
                  "Align marketing with mandatory AIFMD Article 23 disclosures",
                  "Maintain NCA approval matrices and translation records",
                  "For dual-marketing: use U.S. standards as baseline, add 2-page MiFID II alignment note",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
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
                <h3 className="font-semibold mb-2">Stay compliant</h3>
                <p className="text-sm text-white/70 mb-4">
                  CQ helps you maintain compliant marketing materials with built-in guardrails.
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
