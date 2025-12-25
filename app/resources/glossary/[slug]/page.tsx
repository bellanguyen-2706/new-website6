"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ChevronRight,
  ChevronDown,
  BookOpen,
  List,
  ArrowRight,
  Clock,
  Share2,
  Bookmark,
} from "lucide-react"

// Table of contents for the 2 and 20 page
const tableOfContents = [
  { id: "what-is", title: "What is the 2 and 20 Fee Structure?", level: 1 },
  { id: "role", title: "The Role in Alternative Investments", level: 1 },
  { id: "advantages", title: "Advantages and Criticisms", level: 1 },
  { id: "evolution", title: "Evolution and Alternatives", level: 1 },
  { id: "faq", title: "Common Questions", level: 1 },
  { id: "conclusion", title: "Conclusion", level: 1 },
]

// Related glossary terms
const relatedTerms = [
  { title: "Management Fee", slug: "management-fee", description: "The annual fee charged by fund managers" },
  { title: "Performance Fee", slug: "performance-fee", description: "Fee based on investment returns" },
  { title: "Hurdle Rate", slug: "hurdle-rate", description: "Minimum return before performance fees apply" },
  { title: "High-Water Mark", slug: "high-water-mark", description: "Peak value benchmark for fees" },
  { title: "Carried Interest", slug: "carried-interest", description: "Share of profits for fund managers" },
  { title: "Clawback Provision", slug: "clawback-provision", description: "Return of excess fees to investors" },
]

// FAQ data
const faqItems = [
  {
    question: "How does the 2% management fee work?",
    answer: "The 2% management fee is calculated on the total assets under management (AUM) and is collected annually. This fee covers operational expenses and provides a stable income stream for the fund manager."
  },
  {
    question: "What happens if the fund underperforms?",
    answer: "If a fund underperforms, the manager still receives the management fee but may not earn a performance fee. Some funds have \"high-water marks\" ensuring performance fees are only paid on profits exceeding previous peaks."
  },
  {
    question: "Are there any alternatives to the 2 and 20 structure?",
    answer: "Yes, some funds use variations like 1 and 10 or 1.5 and 15, or even fee structures with hurdle rates, which require achieving a minimum return before performance fees are applied."
  },
  {
    question: "Why do investors agree to the 2 and 20 structure?",
    answer: "Investors opt for the 2 and 20 structure as it aligns the manager's incentives with their own, potentially leading to higher returns. The performance fee motivates managers to exceed market expectations."
  },
]

export default function GlossaryTermPage() {
  const [activeSection, setActiveSection] = useState("what-is")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [showSidebar, setShowSidebar] = useState(true)
  const [heroVisible, setHeroVisible] = useState(true)
  const articleRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)

  // Track active section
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

  // Track hero visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setHeroVisible(entry.isIntersecting)
        })
      },
      { threshold: 0.1 }
    )
    const target = heroRef.current
    if (target) observer.observe(target)
    return () => observer.disconnect()
  }, [])

  // Hide sidebar when scrolling past article
  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current) return
      const rect = articleRef.current.getBoundingClientRect()
      const sidebarHeight = 500
      const navHeight = 64
      const articleEnded = rect.bottom <= sidebarHeight + navHeight
      setShowSidebar(!articleEnded)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero Section */}
      <header ref={heroRef} className="relative py-12 md:py-16 bg-[var(--cq-surface-secondary)]/30 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mb-8">
            <Link href="/resources" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Resources
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/resources/glossary" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Glossary
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[var(--cq-text-primary)]">2 and 20 Fee Structure</span>
          </nav>

          {/* Term Header */}
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
              <BookOpen className="w-3 h-3 mr-1.5" />
              Glossary Term
            </Badge>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-6">
              2 and 20 Fee Structure
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed mb-6">
              The standard compensation framework in hedge funds and private equity, combining a 2% management fee with a 20% performance fee.
            </p>

            {/* Meta info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--cq-text-territory)]">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>5 min read</span>
              </div>
              <button className="flex items-center gap-2 hover:text-[var(--cq-text-primary)] transition-colors">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
              <button className="flex items-center gap-2 hover:text-[var(--cq-text-primary)] transition-colors">
                <Bookmark className="w-4 h-4" />
                <span>Save</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div ref={articleRef} className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="lg:flex lg:gap-12">
          {/* Left Sidebar - Table of Contents */}
          <aside className={`hidden lg:block w-[220px] flex-shrink-0 transition-opacity duration-300 ${showSidebar ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <div className={`w-[220px] ${heroVisible ? "relative" : "fixed top-24 left-[max(1.5rem,calc(50%-36rem))]"}`}>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <List className="w-4 h-4 text-[var(--cq-text-territory)]" />
                  <h3 className="font-semibold text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                    On this page
                  </h3>
                </div>
                <nav className="space-y-0.5 border-l-2 border-[var(--cq-stroke-primary)]">
                  {tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block py-1.5 text-sm transition-all -ml-[2px] border-l-2 pl-4 ${
                        activeSection === item.id
                          ? "border-[var(--cq-button-primary)] text-[var(--cq-text-primary)] font-medium"
                          : "border-transparent text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] hover:border-[var(--cq-text-territory)]"
                      }`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </aside>

          {/* Main Article Content */}
          <div className="flex-1 min-w-0 lg:pl-8">
            <article className="prose prose-lg max-w-none">

              {/* What is Section */}
              <section id="what-is" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6 text-[var(--cq-text-primary)]">
                  What is the 2 and 20 Fee Structure?
                </h2>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                  The 2 and 20 fee structure is a compensation framework commonly used in hedge funds and private equity, where managers charge a 2% management fee and a 20% performance fee.
                </p>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                  This approach aligns the interests of asset managers with investors by providing a steady income through management fees while incentivizing strong performance through performance fees. For example, if a fund manages $100 million and earns a 10% return, the manager collects a $2 million management fee and $2 million from performance.
                </p>

                {/* Key Insight Callout */}
                <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-1 bg-[var(--cq-button-primary)] rounded-full" />
                    <div>
                      <p className="font-semibold text-[var(--cq-text-primary)] mb-1">Key Insight</p>
                      <p className="text-[var(--cq-text-secondary)] text-sm">
                        On a $100M fund with 10% returns: 2% management fee = $2M + 20% of $10M gains = $2M performance fee = $4M total compensation.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Role Section */}
              <section id="role" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6 text-[var(--cq-text-primary)]">
                  The Role of the 2 and 20 Fee Structure in Alternative Investments
                </h2>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                  The 2 and 20 fee structure is pivotal in alternative investments due to its dual capability: generating income and promoting high returns. It offers managers a consistent revenue stream while motivating them to outperform market benchmarks.
                </p>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                  In private equity, this structure supports long-term investment strategies, allowing managers to focus on value creation without immediate pressure. In hedge funds, it encourages risk-managed approaches that aim for alpha generation.
                </p>

                {/* Two column comparison */}
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                    <h4 className="font-semibold mb-2 text-[var(--cq-text-primary)]">Private Equity</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">
                      Supports long-term investment strategies and value creation focus
                    </p>
                  </div>
                  <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                    <h4 className="font-semibold mb-2 text-[var(--cq-text-primary)]">Hedge Funds</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">
                      Encourages risk-managed approaches for alpha generation
                    </p>
                  </div>
                </div>
              </section>

              {/* Advantages Section */}
              <section id="advantages" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6 text-[var(--cq-text-primary)]">
                  Advantages and Criticisms of the 2 and 20 Fee Structure
                </h2>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                  One advantage is that it aligns managers&apos; incentives with investors by tying compensation to fund performance. This can lead to aggressive growth strategies that benefit both parties.
                </p>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                  However, the model faces criticism for potentially encouraging excessive risk-taking to achieve high returns. Additionally, the fixed management fee can be seen as unreasonably high, particularly in underperforming years.
                </p>

                {/* Pros and Cons */}
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div className="p-6 rounded-xl border border-green-200 bg-green-50/50 dark:bg-green-950/20 dark:border-green-800">
                    <h4 className="font-semibold mb-4 text-green-800 dark:text-green-200">Advantages</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3 text-sm text-[var(--cq-text-secondary)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 flex-shrink-0" />
                        <span>Aligns manager and investor interests</span>
                      </li>
                      <li className="flex items-start gap-3 text-sm text-[var(--cq-text-secondary)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 flex-shrink-0" />
                        <span>Motivates pursuit of strong returns</span>
                      </li>
                      <li className="flex items-start gap-3 text-sm text-[var(--cq-text-secondary)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 flex-shrink-0" />
                        <span>Provides stable operational funding</span>
                      </li>
                    </ul>
                  </div>
                  <div className="p-6 rounded-xl border border-amber-200 bg-amber-50/50 dark:bg-amber-950/20 dark:border-amber-800">
                    <h4 className="font-semibold mb-4 text-amber-800 dark:text-amber-200">Criticisms</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3 text-sm text-[var(--cq-text-secondary)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 flex-shrink-0" />
                        <span>May encourage excessive risk-taking</span>
                      </li>
                      <li className="flex items-start gap-3 text-sm text-[var(--cq-text-secondary)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 flex-shrink-0" />
                        <span>High fees during underperformance</span>
                      </li>
                      <li className="flex items-start gap-3 text-sm text-[var(--cq-text-secondary)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 flex-shrink-0" />
                        <span>Fixed fees regardless of results</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Evolution Section */}
              <section id="evolution" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6 text-[var(--cq-text-primary)]">
                  Evolution and Alternatives to the 2 and 20 Fee Structure
                </h2>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                  Over time, market dynamics and investor demands have led to variations of the 2 and 20 structure, such as hurdle rates and clawback provisions, which add additional layers of performance-based incentives or investor protections.
                </p>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                  Some funds have shifted towards lower base fees coupled with higher performance incentives, or even fee structures based solely on returns, to better align interests and adapt to evolving market conditions.
                </p>

                {/* Alternative structures */}
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30 mb-6">
                  <h4 className="font-semibold mb-4 text-[var(--cq-text-primary)]">Common Variations</h4>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="text-center p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                      <div className="font-serif text-2xl text-[var(--cq-button-primary)] mb-1">1.5 / 15</div>
                      <div className="text-xs text-[var(--cq-text-territory)]">Lower fee structure</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                      <div className="font-serif text-2xl text-[var(--cq-button-primary)] mb-1">1 / 10</div>
                      <div className="text-xs text-[var(--cq-text-territory)]">Investor-friendly</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
                      <div className="font-serif text-2xl text-[var(--cq-button-primary)] mb-1">0 / 30</div>
                      <div className="text-xs text-[var(--cq-text-territory)]">Performance-only</div>
                    </div>
                  </div>
                </div>
              </section>

              {/* FAQ Section */}
              <section id="faq" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6 text-[var(--cq-text-primary)]">
                  Common Questions About the 2 and 20 Fee Structure
                </h2>

                <div className="space-y-3">
                  {faqItems.map((item, index) => (
                    <div
                      key={index}
                      className="border border-[var(--cq-stroke-primary)] rounded-xl overflow-hidden bg-background"
                    >
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[var(--cq-surface-secondary)]/50 transition-colors"
                      >
                        <span className="font-medium text-[var(--cq-text-primary)] pr-4">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[var(--cq-text-territory)] flex-shrink-0 transition-transform duration-200 ${
                            expandedFaq === index ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-200 ${
                          expandedFaq === index ? "max-h-96" : "max-h-0"
                        }`}
                      >
                        <div className="px-6 pb-4 text-[var(--cq-text-secondary)] leading-relaxed">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Conclusion Section */}
              <section id="conclusion" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6 text-[var(--cq-text-primary)]">
                  Conclusion
                </h2>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                  The 2 and 20 fee structure remains a cornerstone in alternative investments, offering both steady income and performance incentives for fund managers. Despite its criticisms, it continues to evolve, reflecting a balance between rewarding high performance and addressing investor concerns.
                </p>

                {/* Summary box */}
                <div className="p-6 rounded-xl bg-[var(--cq-background-brand)] text-white">
                  <h4 className="font-semibold mb-3">Key Takeaways</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3 text-sm text-white/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
                      <span>2% annual management fee on AUM provides operational stability</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-white/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
                      <span>20% performance fee aligns manager interests with investors</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-white/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
                      <span>Variations like hurdle rates and clawbacks offer investor protection</span>
                    </li>
                  </ul>
                </div>
              </section>

            </article>
          </div>
        </div>
      </div>

      {/* Related Terms Section */}
      <section className="py-16 bg-[var(--cq-surface-secondary)]/30 border-t border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-3xl">Related Terms</h2>
            <Link
              href="/resources/glossary"
              className="text-sm text-[var(--cq-button-primary)] hover:underline flex items-center gap-1"
            >
              View all terms
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedTerms.map((term) => (
              <Link
                key={term.slug}
                href={`/resources/glossary/${term.slug}`}
                className="group p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
              >
                <h3 className="font-semibold text-[var(--cq-text-primary)] mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors">
                  {term.title}
                </h3>
                <p className="text-sm text-[var(--cq-text-secondary)]">
                  {term.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">
            Ready to find the right investors?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Access our database of 150,000+ investors and find LPs aligned with your fund strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[var(--cq-background-brand)] hover:bg-white/90">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white bg-transparent hover:bg-white/10 hover:text-white"
            >
              Explore Database
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
