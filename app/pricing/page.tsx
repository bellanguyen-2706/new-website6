import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Check,
  HelpCircle,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const plans = [
  {
    name: "Free Plan",
    description: "For emerging fund managers with essential tools",
    price: "$0",
    period: "/month",
    highlight: false,
    features: [
      "10 deals, 1 active deal",
      "Quick deal creation (AI-assisted)",
      "100MB data room (10 documents)",
      "5 deal links",
      "Unlimited LP invitations",
      "10 recommendations per deal",
      "2 team members",
      "Allocator database",
      "25 email reveals",
    ],
    cta: "Free plan",
    ctaVariant: "outline" as const,
    ctaLink: "https://app.capq.ai/home/",
  },
  {
    name: "Full Plan",
    description: "Comprehensive platform for institutional fundraising",
    price: "Custom pricing",
    period: "",
    highlight: true,
    badge: "Full Plan",
    features: [
      "Unlimited deals",
      "Quick deal creation (AI-assisted) and analytics",
      "1GB data room (1,000 documents)",
      "Unlimited deal links",
      "Unlimited LP invitations",
      "100+ recommendations per deal",
      "Unlimited team members",
      "Full investor database",
      "Unlimited email reveals",
      "LP request center",
      "NDA management (200 signatures/month)",
      "AI due diligence assistant",
      "Advanced search & filters",
      "Firm & contact intelligence",
    ],
    cta: "Contact us",
    ctaVariant: "default" as const,
    ctaLink: "/contact",
  },
]

const faqs = [
  {
    question: "Is there a free trial?",
    answer: "Yes! You can start with our Free Plan immediately. No credit card required to get started.",
  },
  {
    question: "Can I change plans at any time?",
    answer: "Absolutely. You can upgrade to the Full Plan at any time. Contact our team to discuss your needs.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, Mastercard, American Express) and can arrange wire transfers for enterprise customers.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes. We use bank-level encryption, are SOC 2 compliant, and never share your data. Your data is never used to train AI models.",
  },
  {
    question: "What happens to my data if I cancel?",
    answer: "You can export all your data at any time. After cancellation, we retain your data for 30 days before permanent deletion.",
  },
  {
    question: "Do you offer custom enterprise solutions?",
    answer: "Yes! Our Full Plan can be customized to meet your specific requirements. Contact us to discuss your needs.",
  },
]

const comparisonCategories = [
  {
    name: "Deal Syndication",
    features: [
      { name: "Total deals", free: "10", full: "Unlimited" },
      { name: "Active deals", free: "1", full: "Unlimited" },
      { name: "Quick deal creation (AI assisted)", free: true, full: true },
      { name: "Structured deal workflow", free: true, full: true },
      { name: "Pitch deck integration", free: true, full: true },
      { name: "Investment memorandum", free: true, full: true },
    ],
  },
  {
    name: "Data Room",
    features: [
      { name: "Secure storage capacity", free: "100MB", full: "1GB" },
      { name: "Document capacity", free: "10 documents", full: "1000 documents" },
    ],
  },
  {
    name: "LP & Co-Investor Management",
    features: [
      { name: "LP invitation capacity", free: "Unlimited", full: "Unlimited" },
      { name: "Deal links", free: "5", full: "Unlimited" },
      { name: "Investor recommendations", free: "10 per deal", full: "100 per deal" },
    ],
  },
  {
    name: "Team & Collaboration",
    features: [
      { name: "LP request management", free: false, full: true },
      { name: "Deal team access", free: "2 per deal", full: "Unlimited" },
      { name: "Placement agent collaboration", free: "1 per deal", full: "Unlimited" },
      { name: "Activity feed", free: true, full: true },
      { name: "Performance analytics", free: true, full: true },
    ],
  },
  {
    name: "Compliance & Legal",
    features: [
      { name: "NDA management & e-signature", free: "$200/mo add-on", full: "Included (200 signatures/month)" },
      { name: "Custom NDA templates", free: true, full: true },
    ],
  },
  {
    name: "AI-Powered Due Diligence",
    features: [
      { name: "AI data room assistant", free: "$200/mo add-on", full: "Included" },
      { name: "AI query credits", free: "$50 per 1000", full: "$50 per 1000" },
    ],
  },
  {
    name: "CQ Database",
    features: [
      { name: "Capital allocator database", free: true, full: true },
      { name: "Asset manager database", free: "Inquiry", full: "Inquiry" },
      { name: "Institutional firm intelligence", free: "Limited", full: "Full" },
      { name: "LP decision-maker profiles", free: "Limited", full: "All" },
      { name: "Email reveals", free: "25 credits", full: "Unlimited" },
      { name: "Advanced search & segmentation", free: "Basic", full: "Advanced" },
      { name: "LP list management", free: true, full: true },
    ],
  },
]

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="pricing" />

      {/* Hero */}
      <section className="relative py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              <Sparkles className="w-3 h-3 mr-1.5" />
              Pricing
            </Badge>
            <h1 className="font-serif text-5xl sm:text-6xl mb-6">
              Everything you need to run your fundraise
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed mb-8">
              Access the most comprehensive fundraising tools including investor management, deal tracking, AI-powered data rooms, and advanced analytics.
            </p>
            <div className="flex flex-wrap gap-6 text-sm text-[var(--cq-text-secondary)]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[var(--cq-button-primary)]" />
                Enterprise deal management
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[var(--cq-button-primary)]" />
                55,000+ verified investors
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[var(--cq-button-primary)]" />
                AI-enhanced data room
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[var(--cq-button-primary)]" />
                Analytics & LP reporting
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl mb-4">Choose your plan</h2>
            <p className="text-[var(--cq-text-secondary)] max-w-2xl mx-auto">
              Start free or unlock the full power of CQ with our enterprise plan.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-2xl border p-8 ${
                  plan.highlight
                    ? "border-[var(--cq-button-primary)] ring-1 ring-[var(--cq-button-primary)]/20"
                    : "border-[var(--cq-stroke-primary)] bg-background"
                }`}
              >
                <Badge
                  variant="secondary"
                  className={`mb-4 ${
                    plan.highlight
                      ? "bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]"
                      : "bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]"
                  }`}
                >
                  {plan.name}
                </Badge>

                <div className="mb-2">
                  <span className="font-serif text-4xl">{plan.price}</span>
                  {plan.period && (
                    <span className="text-[var(--cq-text-territory)]">{plan.period}</span>
                  )}
                </div>

                <p className="text-sm text-[var(--cq-text-territory)] mb-6">{plan.description}</p>

                <Button
                  className={`w-full mb-8 ${
                    plan.highlight
                      ? "bg-[var(--cq-button-primary)] hover:bg-[var(--cq-button-primary)]/90"
                      : "bg-[var(--cq-text-territory)] hover:bg-[var(--cq-text-territory)]/90 text-white"
                  }`}
                  asChild
                >
                  <Link href={plan.ctaLink}>
                    {plan.cta}
                  </Link>
                </Button>

                <ul className="space-y-3">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Feature Comparison */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl tracking-tight mb-4">Detailed Feature Comparison</h2>
            <p className="text-[var(--cq-text-secondary)]">
              Compare all features across our pricing tiers to find the perfect plan for your fundraising needs.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border border-[var(--cq-stroke-primary)] rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-background">
                  <th className="text-left py-4 px-6 font-medium border-b border-[var(--cq-stroke-primary)]"></th>
                  <th className="text-center py-4 px-6 font-medium border-b border-[var(--cq-stroke-primary)]">
                    <div>Free</div>
                    <div className="text-sm font-normal text-[var(--cq-text-territory)]">Free plan</div>
                  </th>
                  <th className="text-center py-4 px-6 font-medium border-b border-[var(--cq-stroke-primary)]">
                    <div>Full</div>
                    <div className="text-sm font-normal text-[var(--cq-text-territory)]">Contact us</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonCategories.map((category, catIndex) => (
                  <>
                    <tr key={`cat-${catIndex}`} className="bg-[var(--cq-surface-secondary)]">
                      <td colSpan={3} className="py-3 px-6 font-semibold text-sm border-b border-[var(--cq-stroke-primary)]">
                        {category.name}
                      </td>
                    </tr>
                    {category.features.map((feature, featIndex) => (
                      <tr key={`feat-${catIndex}-${featIndex}`} className="bg-background">
                        <td className="py-3 px-6 text-sm text-[var(--cq-text-secondary)] border-b border-[var(--cq-stroke-secondary)]">
                          {feature.name}
                        </td>
                        <td className="py-3 px-6 text-center text-sm border-b border-[var(--cq-stroke-secondary)]">
                          {typeof feature.free === "boolean" ? (
                            feature.free ? (
                              <Check className="w-4 h-4 mx-auto text-[var(--cq-text-primary)]" />
                            ) : (
                              <span className="text-[var(--cq-text-territory)]">–</span>
                            )
                          ) : (
                            <span className="text-[var(--cq-text-territory)]">{feature.free}</span>
                          )}
                        </td>
                        <td className="py-3 px-6 text-center text-sm border-b border-[var(--cq-stroke-secondary)]">
                          {typeof feature.full === "boolean" ? (
                            feature.full ? (
                              <Check className="w-4 h-4 mx-auto text-[var(--cq-text-primary)]" />
                            ) : (
                              <span className="text-[var(--cq-text-territory)]">–</span>
                            )
                          ) : (
                            <span className="text-[var(--cq-text-secondary)]">{feature.full}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              <HelpCircle className="w-3 h-3 mr-1.5" />
              FAQ
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">Frequently asked questions</h2>
            <p className="text-[var(--cq-text-secondary)]">
              Can&apos;t find what you&apos;re looking for?{" "}
              <Link href="/contact" className="text-[var(--cq-button-primary)] hover:underline">
                Contact us
              </Link>
            </p>
          </div>

          <div className="grid gap-6">
            {faqs.map((faq, i) => (
              <div key={i} className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Join hundreds of fund managers who are closing deals faster with CQ. Start with our free plan today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="h-14 px-10 text-lg bg-white text-[var(--cq-background-brand)] hover:bg-white/90" asChild>
              <Link href="https://app.capq.ai/home/">
                Start free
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
                Talk to sales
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
