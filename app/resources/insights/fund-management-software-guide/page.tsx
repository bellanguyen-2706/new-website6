"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  List,
  Share2,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "introduction", title: "Introduction", level: 1 },
  { id: "what-is-fund-management-software", title: "What is Fund Management Software?", level: 1 },
  { id: "key-features", title: "Key Features to Look For", level: 1 },
  { id: "investor-management", title: "Investor Management & CRM", level: 2 },
  { id: "portfolio-tracking", title: "Portfolio Tracking & Analytics", level: 2 },
  { id: "compliance", title: "Compliance & Reporting", level: 2 },
  { id: "data-rooms", title: "Secure Data Rooms", level: 2 },
  { id: "evaluation-criteria", title: "Evaluation Criteria", level: 1 },
  { id: "top-solutions", title: "Top Solutions in 2025", level: 1 },
  { id: "implementation", title: "Implementation Best Practices", level: 1 },
  { id: "conclusion", title: "Conclusion", level: 1 },
]

const relatedArticles = [
  {
    title: "Top-Rated Investment Software in 2025",
    category: "Industry Trends",
    readTime: "10 min read",
    href: "#",
  },
  {
    title: "Private Equity Fund Management Software",
    category: "Private Equity",
    readTime: "15 min read",
    href: "#",
  },
  {
    title: "Portfolio Management for High-Complexity Funds",
    category: "Technology",
    readTime: "8 min read",
    href: "#",
  },
]

export default function BlogPostPage() {
  const [activeSection, setActiveSection] = useState("introduction")
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "-20% 0px -80% 0px" }
    )

    tableOfContents.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Article Header */}
      <header className="relative pt-12 pb-16 bg-[var(--cq-surface-secondary)]/30 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mb-8">
            <Link href="/resources" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Resources
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/resources/insights" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Insights
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[var(--cq-text-secondary)]">Technology</span>
          </nav>

          <div className="max-w-4xl">
            <Badge variant="secondary" className="mb-6">
              Technology
            </Badge>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-6 leading-[1.1]">
              2025 Guide: How to Choose the Best Fund Management Software
            </h1>

            <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed mb-8">
              A comprehensive guide to selecting the right fund management software for your
              investment firm&apos;s specific needs, workflows, and growth objectives.
            </p>

            {/* Author & Meta */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-[var(--cq-stroke-primary)]">
              <Link href="/authors/cq-research-team" className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full bg-[var(--cq-background-brand)] flex items-center justify-center text-white font-medium">
                  CQ
                </div>
                <div>
                  <div className="font-medium group-hover:text-[var(--cq-button-primary)] transition-colors">CQ Research Team</div>
                  <div className="text-sm text-[var(--cq-text-territory)]">Alternative Investment Insights</div>
                </div>
              </Link>

              <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>December 2024</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>12 min read</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid lg:grid-cols-[1fr_280px] gap-12">
          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            {/* Introduction */}
            <section id="introduction" className="mb-12">
              <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                The alternative investment landscape is evolving rapidly. As fund managers face increasing
                complexity in portfolio management, investor relations, and regulatory compliance, the right
                software solution can mean the difference between operational excellence and costly inefficiencies.
              </p>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                This comprehensive guide will walk you through everything you need to know about selecting
                fund management software in 2025, from key features to evaluation criteria, helping you make
                an informed decision that aligns with your firm&apos;s specific needs.
              </p>
            </section>

            {/* What is Fund Management Software */}
            <section id="what-is-fund-management-software" className="mb-12">
              <h2 className="font-serif text-3xl mb-6 pb-3 border-b border-[var(--cq-stroke-primary)]">
                What is Fund Management Software?
              </h2>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                Fund management software is a comprehensive technology solution designed to streamline
                the operations of investment funds, including private equity, venture capital, hedge funds,
                and real estate investment firms. These platforms typically integrate multiple functions
                into a unified system.
              </p>

              <div className="bg-[var(--cq-surface-secondary)]/50 rounded-xl p-6 mb-6 border border-[var(--cq-stroke-primary)]">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  Core Functions Include:
                </h4>
                <ul className="space-y-3">
                  {[
                    "Investor relationship management and communications",
                    "Deal pipeline and portfolio tracking",
                    "Document management and secure data rooms",
                    "Financial reporting and analytics",
                    "Compliance monitoring and audit trails",
                    "Capital call and distribution management",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
                      <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Key Features */}
            <section id="key-features" className="mb-12">
              <h2 className="font-serif text-3xl mb-6 pb-3 border-b border-[var(--cq-stroke-primary)]">
                Key Features to Look For
              </h2>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-8">
                When evaluating fund management software, certain features are essential for modern
                investment operations. Here are the key capabilities you should prioritize:
              </p>

              {/* Investor Management */}
              <div id="investor-management" className="mb-10">
                <h3 className="font-serif text-2xl mb-4">1. Investor Management & CRM</h3>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-4">
                  A robust investor management system is the backbone of successful fundraising and
                  LP relations. Look for platforms that offer:
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {[
                    { title: "Contact Management", desc: "Centralized database of investor contacts, commitments, and preferences" },
                    { title: "Communication Tracking", desc: "Email integration and activity logging for complete interaction history" },
                    { title: "Pipeline Management", desc: "Visual deal flow tracking from initial contact to close" },
                    { title: "Investor Portal", desc: "Self-service access for LPs to view documents and reports" },
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
                      <h5 className="font-semibold mb-1">{item.title}</h5>
                      <p className="text-sm text-[var(--cq-text-secondary)]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Portfolio Tracking */}
              <div id="portfolio-tracking" className="mb-10">
                <h3 className="font-serif text-2xl mb-4">2. Portfolio Tracking & Analytics</h3>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-4">
                  Real-time visibility into portfolio performance is critical for both internal
                  decision-making and investor reporting. Key capabilities include:
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Real-time NAV calculations and performance metrics",
                    "Customizable dashboards with KPI tracking",
                    "Multi-currency support with automatic conversions",
                    "Integration with market data providers",
                    "Scenario modeling and forecasting tools",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
                      <div className="w-6 h-6 rounded-full bg-[var(--cq-badge-blue)] flex items-center justify-center text-xs font-medium text-[var(--cq-button-primary)] flex-shrink-0">
                        {i + 1}
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Compliance */}
              <div id="compliance" className="mb-10">
                <h3 className="font-serif text-2xl mb-4">3. Compliance & Reporting</h3>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-4">
                  Regulatory requirements continue to increase across jurisdictions. Your software
                  should simplify compliance with:
                </p>
                <div className="bg-[var(--cq-background-brand)] text-white rounded-xl p-6 mb-6">
                  <h4 className="font-semibold mb-4">Compliance Essentials</h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      "Automated regulatory reporting (Form PF, AIFMD, etc.)",
                      "Complete audit trails for all transactions",
                      "AML/KYC document management",
                      "Electronic signature integration",
                      "Customizable approval workflows",
                      "Data retention policy enforcement",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className="text-white/90">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Data Rooms */}
              <div id="data-rooms" className="mb-10">
                <h3 className="font-serif text-2xl mb-4">4. Secure Data Rooms</h3>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-4">
                  Secure document sharing is essential for due diligence and ongoing investor
                  communications. Modern data rooms should offer:
                </p>
                <div className="border border-[var(--cq-stroke-primary)] rounded-xl overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-[var(--cq-surface-secondary)]">
                      <tr>
                        <th className="text-left px-4 py-3 font-semibold">Feature</th>
                        <th className="text-left px-4 py-3 font-semibold">Importance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--cq-stroke-primary)]">
                      {[
                        { feature: "Granular access controls", importance: "Critical" },
                        { feature: "Watermarking & DRM", importance: "High" },
                        { feature: "Activity tracking", importance: "Critical" },
                        { feature: "Bulk upload/download", importance: "Medium" },
                        { feature: "Q&A management", importance: "High" },
                        { feature: "AI-powered search", importance: "Emerging" },
                      ].map((row, i) => (
                        <tr key={i}>
                          <td className="px-4 py-3 text-[var(--cq-text-secondary)]">{row.feature}</td>
                          <td className="px-4 py-3">
                            <Badge
                              variant="secondary"
                              className={
                                row.importance === "Critical"
                                  ? "bg-red-100 text-red-700"
                                  : row.importance === "High"
                                  ? "bg-amber-100 text-amber-700"
                                  : row.importance === "Emerging"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-gray-100 text-gray-700"
                              }
                            >
                              {row.importance}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Evaluation Criteria */}
            <section id="evaluation-criteria" className="mb-12">
              <h2 className="font-serif text-3xl mb-6 pb-3 border-b border-[var(--cq-stroke-primary)]">
                Evaluation Criteria
              </h2>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                Beyond feature comparisons, consider these critical factors when evaluating solutions:
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: "Scalability",
                    description: "Can the platform grow with your AUM? Consider both technical capacity and pricing models that accommodate growth.",
                  },
                  {
                    title: "Integration Capabilities",
                    description: "Does it connect with your existing tools? Look for robust APIs, pre-built integrations with accounting software, and data import/export flexibility.",
                  },
                  {
                    title: "Security & Compliance",
                    description: "Verify SOC 2 certification, data encryption standards, and compliance with relevant regulations (GDPR, SEC, etc.).",
                  },
                  {
                    title: "User Experience",
                    description: "Complex doesn't mean complicated. The best platforms offer powerful features with intuitive interfaces that minimize training time.",
                  },
                  {
                    title: "Support & Training",
                    description: "Evaluate onboarding processes, ongoing support availability, and resources for team training.",
                  },
                  {
                    title: "Total Cost of Ownership",
                    description: "Beyond subscription fees, consider implementation costs, training, integrations, and potential hidden fees.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center font-semibold flex-shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-[var(--cq-text-secondary)]">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Top Solutions */}
            <section id="top-solutions" className="mb-12">
              <h2 className="font-serif text-3xl mb-6 pb-3 border-b border-[var(--cq-stroke-primary)]">
                Top Solutions in 2025
              </h2>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                The fund management software landscape includes both established enterprise solutions
                and innovative newcomers. Here&apos;s how they compare:
              </p>

              <div className="bg-[var(--cq-surface-secondary)]/30 rounded-xl p-6 border border-[var(--cq-stroke-primary)] mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <Image src="/cq-logo.svg" alt="CQ" width={40} height={40} />
                  <div>
                    <h4 className="font-semibold">CQ Platform</h4>
                    <p className="text-sm text-[var(--cq-text-territory)]">AI-Powered Fundraising & Deal Management</p>
                  </div>
                </div>
                <p className="text-[var(--cq-text-secondary)] mb-4">
                  CQ stands out for its AI-first approach to fundraising, combining a comprehensive
                  investor database with intelligent matching, automated memo generation, and
                  modern data room capabilities.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["AI Investor Matching", "150K+ Investor Database", "Automated Memos", "Secure Data Rooms"].map((tag, i) => (
                    <Badge key={i} variant="secondary" className="bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <p className="text-sm text-[var(--cq-text-territory)] italic">
                Note: The optimal choice depends on your specific fund type, size, and operational needs.
                We recommend evaluating multiple platforms through demos and trials.
              </p>
            </section>

            {/* Implementation */}
            <section id="implementation" className="mb-12">
              <h2 className="font-serif text-3xl mb-6 pb-3 border-b border-[var(--cq-stroke-primary)]">
                Implementation Best Practices
              </h2>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                A successful implementation requires careful planning and execution. Follow these
                best practices to maximize your ROI:
              </p>

              <div className="space-y-4">
                {[
                  {
                    phase: "Phase 1: Discovery",
                    tasks: ["Document current workflows", "Identify pain points", "Define success metrics", "Engage stakeholders"],
                  },
                  {
                    phase: "Phase 2: Selection",
                    tasks: ["Create requirements checklist", "Schedule vendor demos", "Check references", "Negotiate contracts"],
                  },
                  {
                    phase: "Phase 3: Implementation",
                    tasks: ["Plan data migration", "Configure workflows", "Set up integrations", "User acceptance testing"],
                  },
                  {
                    phase: "Phase 4: Adoption",
                    tasks: ["Train all users", "Document processes", "Monitor usage metrics", "Gather feedback"],
                  },
                ].map((phase, i) => (
                  <div key={i} className="border border-[var(--cq-stroke-primary)] rounded-xl p-5">
                    <h4 className="font-semibold mb-3">{phase.phase}</h4>
                    <div className="flex flex-wrap gap-2">
                      {phase.tasks.map((task, j) => (
                        <span key={j} className="text-sm px-3 py-1 rounded-full bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">
                          {task}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Conclusion */}
            <section id="conclusion" className="mb-12">
              <h2 className="font-serif text-3xl mb-6 pb-3 border-b border-[var(--cq-stroke-primary)]">
                Conclusion
              </h2>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                Choosing the right fund management software is a significant decision that will impact
                your firm&apos;s efficiency, investor relationships, and competitive position for years to come.
                By carefully evaluating your needs, prioritizing the features that matter most, and
                following implementation best practices, you can select a solution that drives real value.
              </p>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                The best platforms in 2025 are those that combine comprehensive functionality with
                modern AI capabilities, enabling fund managers to work smarter, not harder. Whether
                you&apos;re launching your first fund or managing billions in AUM, the right technology
                partner can be transformative.
              </p>

              <div className="bg-gradient-to-r from-[var(--cq-button-primary)] to-[var(--cq-background-brand)] rounded-xl p-8 text-white">
                <h3 className="font-serif text-2xl mb-3">Ready to transform your fundraising?</h3>
                <p className="text-white/80 mb-6">
                  See how CQ can help you find investors, manage your pipeline, and close deals faster.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" className="bg-white text-[var(--cq-button-primary)] hover:bg-white/90" asChild>
                    <Link href="https://app.capq.ai/home/">
                      Start for free
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
                    <Link href="/contact">
                      Book a demo
                    </Link>
                  </Button>
                </div>
              </div>
            </section>

            {/* Share */}
            <div className="flex items-center justify-between py-8 border-t border-b border-[var(--cq-stroke-primary)]">
              <div className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)]">
                <Share2 className="w-4 h-4" />
                <span>Share this article:</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://twitter.com/intent/tweet?url="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-[var(--cq-surface-secondary)] transition-colors"
                >
                  <svg className="w-5 h-5 text-[var(--cq-text-territory)]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/sharing/share-offsite/?url="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-[var(--cq-surface-secondary)] transition-colors"
                >
                  <svg className="w-5 h-5 text-[var(--cq-text-territory)]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <button
                  onClick={copyLink}
                  className="p-2 rounded-lg hover:bg-[var(--cq-surface-secondary)] transition-colors"
                >
                  <Copy className="w-5 h-5 text-[var(--cq-text-territory)]" />
                </button>
                {copied && (
                  <span className="text-sm text-green-600">Copied!</span>
                )}
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-8">
              {/* Table of Contents */}
              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <div className="flex items-center gap-2 mb-4">
                  <List className="w-4 h-4 text-[var(--cq-text-territory)]" />
                  <h3 className="font-semibold text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                    Table of Contents
                  </h3>
                </div>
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

              {/* CTA Card */}
              <div className="p-6 rounded-xl bg-[var(--cq-background-brand)] text-white">
                <h4 className="font-semibold mb-2">Try CQ Free</h4>
                <p className="text-sm text-white/70 mb-4">
                  Access 150K+ investors and AI-powered tools.
                </p>
                <Button size="sm" className="w-full bg-white text-[var(--cq-background-brand)] hover:bg-white/90" asChild>
                  <Link href="https://app.capq.ai/home/">
                    Get started
                  </Link>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Related Articles */}
      <section className="py-16 bg-[var(--cq-surface-secondary)]/30 border-t border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-3xl">Related Articles</h2>
            <Link
              href="/resources/insights"
              className="text-sm text-[var(--cq-button-primary)] hover:underline flex items-center gap-1"
            >
              View all insights
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {relatedArticles.map((article, i) => (
              <Link
                key={i}
                href={article.href}
                className="group p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
              >
                <Badge variant="secondary" className="mb-3 text-xs">
                  {article.category}
                </Badge>
                <h3 className="font-semibold mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors">
                  {article.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-[var(--cq-text-territory)]">
                  <Clock className="w-3 h-3" />
                  <span>{article.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Back to Insights */}
      <div className="mx-auto max-w-6xl px-6 py-8">
        <Link
          href="/resources/insights"
          className="inline-flex items-center gap-2 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-button-primary)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Insights
        </Link>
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
