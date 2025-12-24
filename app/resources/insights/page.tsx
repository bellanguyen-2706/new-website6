import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const featuredArticles = [
  {
    category: "Technology",
    title: "2025 Guide: How to Choose the Best Fund Management Software",
    description: "A comprehensive guide to selecting the right fund management software for your investment firm's specific needs and workflows.",
    readTime: "12 min read",
    date: "Dec 2024",
    featured: true,
    href: "/resources/insights/fund-management-software-guide",
  },
  {
    category: "Industry Trends",
    title: "Top-Rated Investment Software in 2025",
    description: "An analysis of the leading investment management platforms and what makes them stand out in today's market.",
    readTime: "10 min read",
    date: "Dec 2024",
    featured: true,
    href: "#",
  },
  {
    category: "Private Equity",
    title: "Private Equity Fund Management Software in 2025",
    description: "Exploring the specialized software solutions designed for PE firms to streamline operations and investor relations.",
    readTime: "15 min read",
    date: "Nov 2024",
    featured: true,
    href: "#",
  },
]

const articles = [
  {
    category: "Technology",
    title: "Portfolio Management Software for High-Complexity Funds",
    description: "How sophisticated portfolio management tools help funds navigate complex multi-asset strategies.",
    readTime: "8 min read",
    date: "Nov 2024",
  },
  {
    category: "Cloud Solutions",
    title: "Cloud-Based Investment Software Solutions",
    description: "The benefits and considerations of moving investment operations to cloud-based platforms.",
    readTime: "7 min read",
    date: "Nov 2024",
  },
  {
    category: "Alternative Investments",
    title: "Alternative Investment Management Software",
    description: "Specialized software solutions for managing alternative investment portfolios and complex fund structures.",
    readTime: "10 min read",
    date: "Oct 2024",
  },
  {
    category: "LP Relations",
    title: "LP Reporting and Communication Strategies",
    description: "Best practices for maintaining strong investor relationships through effective reporting and communication.",
    readTime: "9 min read",
    date: "Oct 2024",
  },
  {
    category: "Framework",
    title: "Types of Alternative Investments: A Complete Framework",
    description: "Understanding the different categories of alternative investments and how they fit into portfolio construction.",
    readTime: "14 min read",
    date: "Sep 2024",
  },
  {
    category: "Regional",
    title: "Top Private Equity Firms in California",
    description: "A comprehensive directory of leading PE firms based in California and their investment focus areas.",
    readTime: "11 min read",
    date: "Sep 2024",
  },
]

const categories = [
  { name: "All", count: 24 },
  { name: "Technology", count: 8 },
  { name: "Private Equity", count: 6 },
  { name: "Industry Trends", count: 5 },
  { name: "Regional", count: 5 },
]

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero */}
      <section className="relative py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              <TrendingUp className="w-3 h-3 mr-1.5" />
              Insights
            </Badge>
            <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-6">
              Expertise & Trends in Alternative Investing
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed">
              Stay informed with the latest insights, analysis, and best practices for fund managers, allocators, and investment professionals.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-serif text-3xl tracking-tight mb-8">Featured</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredArticles.map((article, i) => (
              <Link
                key={i}
                href={article.href}
                className="group rounded-2xl border border-[var(--cq-stroke-primary)] bg-background overflow-hidden hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-[var(--cq-button-primary)]/10 to-[var(--cq-background-brand)]/10 flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-[var(--cq-button-primary)]/50" />
                </div>
                <div className="p-6">
                  <Badge variant="secondary" className="mb-3 text-xs">
                    {article.category}
                  </Badge>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[var(--cq-text-secondary)] mb-4 leading-relaxed line-clamp-2">
                    {article.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-[var(--cq-text-territory)]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {article.date}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="font-serif text-3xl tracking-tight">All Articles</h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    i === 0
                      ? "bg-[var(--cq-button-black)] text-white"
                      : "bg-background border border-[var(--cq-stroke-primary)] hover:border-[var(--cq-button-primary)]/30"
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, i) => (
              <Link
                key={i}
                href="#"
                className="group p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
              >
                <Badge variant="secondary" className="mb-3 text-xs">
                  {article.category}
                </Badge>
                <h3 className="font-semibold mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-[var(--cq-text-secondary)] mb-4 leading-relaxed line-clamp-2">
                  {article.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-[var(--cq-text-territory)]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load more articles
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
            Ready to transform your fundraising?
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Join hundreds of fund managers using CQ to connect with investors and close deals faster.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="h-14 px-10 text-lg bg-white text-[var(--cq-background-brand)] hover:bg-white/90" asChild>
              <Link href="https://app.capq.ai/home/">
                Get started free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-10 text-lg border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/contact">
                Book a demo
              </Link>
            </Button>
          </div>
        </div>
      </section>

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
