import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BarChart3,
  Brain,
  Database,
  FileText,
  FolderLock,
  Globe,
  LineChart,
  Mail,
  MessageSquare,
  PieChart,
  Search,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Section, SectionHeader } from "@/components/section"
import { CTASection } from "@/components/cta-section"

const features = [
  {
    id: "investor-database",
    icon: Database,
    title: "AI Investor Database",
    subtitle: "150,000+ Curated Profiles",
    description:
      "Access the most comprehensive database of institutional investors, family offices, and high-net-worth individuals. Our AI continuously updates and enriches profiles with investment preferences, recent activity, and contact information.",
    highlights: [
      "Real-time profile updates",
      "Investment preference tracking",
      "Direct contact information",
      "Historical investment data",
    ],
    image: "/firms.png",
  },
  {
    id: "investor-matching",
    icon: Target,
    title: "Smart Investor Matching",
    subtitle: "AI-Powered Recommendations",
    description:
      "Our proprietary matching algorithm analyzes your fund strategy, track record, and deal criteria to surface the most relevant investors. Stop wasting time on misaligned prospects.",
    highlights: [
      "Strategy alignment scoring",
      "Ticket size matching",
      "Sector preference analysis",
      "Geographic focus filtering",
    ],
    image: "/matching.png",
  },
  {
    id: "memo-generator",
    icon: FileText,
    title: "Investment Memo Generator",
    subtitle: "Professional Documents in Seconds",
    description:
      "Generate polished investment memos, teasers, and pitch materials with AI. Simply input your deal details and let CQ create institutional-quality documents that impress investors.",
    highlights: [
      "Multiple template formats",
      "Brand customization",
      "Auto-populated financials",
      "Export to PDF/DOCX",
    ],
    image: "/memogeneration.png",
  },
  {
    id: "deal-management",
    icon: LineChart,
    title: "Deal Pipeline Management",
    subtitle: "Centralized Deal Tracking",
    description:
      "Manage your entire deal flow from a single dashboard. Track investor engagement, monitor pitch deck views, and collaborate with your team in real-time.",
    highlights: [
      "Visual pipeline view",
      "Engagement analytics",
      "Team collaboration",
      "Activity timeline",
    ],
    image: "/deal-management.png",
  },
  {
    id: "data-rooms",
    icon: FolderLock,
    title: "Secure Data Rooms",
    subtitle: "Enterprise-Grade Security",
    description:
      "Share sensitive documents with confidence. Our AI-enhanced data rooms provide granular access controls, audit trails, and intelligent document organization for seamless due diligence.",
    highlights: [
      "Granular permissions",
      "View tracking & analytics",
      "Watermarking",
      "AI-powered search",
    ],
    image: "/data-room.png",
  },
  {
    id: "crm",
    icon: Users,
    title: "LP Relationship Management",
    subtitle: "Nurture Your Network",
    description:
      "Build lasting relationships with your investor network. Track all communications, set follow-up reminders, and maintain detailed notes on every interaction.",
    highlights: [
      "Communication history",
      "Automated reminders",
      "Email integration",
      "Relationship scoring",
    ],
    image: "/contact.jpg",
  },
]

const integrations = [
  { name: "Salesforce", icon: Globe },
  { name: "HubSpot", icon: MessageSquare },
  { name: "Gmail", icon: Mail },
  { name: "Outlook", icon: Mail },
  { name: "Slack", icon: MessageSquare },
  { name: "DocuSign", icon: FileText },
]

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="product" />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[var(--cq-button-primary)] rounded-full blur-[150px] opacity-[0.05]" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
              <Sparkles className="w-3 h-3 mr-1.5" />
              Platform Overview
            </Badge>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] mb-6">
              The complete fundraising platform for alternative investments
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
              Everything you need to find investors, manage deals, and close faster — powered by AI and built specifically for fund managers.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="h-12 px-8 bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90"
              >
                <Link href="https://app.capq.ai/home/">
                  Start for free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8" asChild>
                <Link href="/contact">Watch demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Navigation */}
      <section className="border-y border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex overflow-x-auto py-4 gap-2 scrollbar-hide">
            {features.map((feature) => (
              <a
                key={feature.id}
                href={`#${feature.id}`}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm whitespace-nowrap bg-background border border-[var(--cq-stroke-primary)] hover:border-[var(--cq-button-primary)]/30 hover:bg-[var(--cq-surface-selected)] transition-colors"
              >
                <feature.icon className="w-4 h-4" />
                {feature.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Sections */}
      {features.map((feature, index) => (
        <Section
          key={feature.id}
          id={feature.id}
          background={index % 2 === 1 ? "muted" : "default"}
        >
          <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
            <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
              <div className="inline-flex p-3 rounded-xl bg-[var(--cq-button-primary)] text-white mb-6">
                <feature.icon className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-4xl tracking-tight mb-2">{feature.title}</h2>
              <p className="text-[var(--cq-button-primary)] font-medium mb-4">{feature.subtitle}</p>
              <p className="text-lg text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
                {feature.description}
              </p>
              <ul className="space-y-3 mb-8">
                {feature.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[var(--cq-badge-blue)] flex items-center justify-center">
                      <Zap className="w-3 h-3 text-[var(--cq-button-primary)]" />
                    </div>
                    <span className="text-[var(--cq-text-secondary)]">{highlight}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="group">
                Learn more
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <div className={`${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
              <div
                className={`relative aspect-[4/3] rounded-2xl border border-[var(--cq-stroke-primary)] overflow-hidden shadow-lg shadow-black/10 ${
                  index === 0 ? "bg-white" : "bg-[var(--cq-surface-secondary)]/40"
                }`}
              >
                <Image
                  src={feature.image}
                  alt={`${feature.title} product screenshot`}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className={index === 0 ? "object-contain" : "object-cover"}
                  priority={index === 0}
                />
                {index !== 0 && (
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent pointer-events-none" />
                )}
              </div>
            </div>
          </div>
        </Section>
      ))}

      {/* AI Capabilities */}
      <Section background="brand">
        <SectionHeader
          badge="AI-Powered"
          badgeIcon={<Brain className="w-3 h-3" />}
          title="Intelligence built into every feature"
          description="Our AI doesn't just automate tasks — it provides insights that help you make better decisions."
          centered
          className="text-white [&_p]:text-white/70"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Search,
              title: "Smart Search",
              description: "Natural language queries across your entire database. Find investors by strategy, geography, or recent activity.",
            },
            {
              icon: BarChart3,
              title: "Predictive Analytics",
              description: "AI-powered scoring predicts which investors are most likely to engage with your specific opportunity.",
            },
            {
              icon: PieChart,
              title: "Portfolio Analysis",
              description: "Understand investor portfolios and identify gaps where your fund could be a perfect fit.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10">
              <div className="inline-flex p-3 rounded-xl bg-white/10 mb-6">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-white/60 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Integrations */}
      <Section>
        <SectionHeader
          badge="Integrations"
          title="Works with your existing tools"
          description="CQ integrates seamlessly with the tools you already use, so you can get started without disrupting your workflow."
          centered
        />

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {integrations.map((integration, i) => (
            <div
              key={i}
              className="aspect-square rounded-2xl border border-[var(--cq-stroke-primary)] bg-background flex flex-col items-center justify-center gap-3 hover:border-[var(--cq-button-primary)]/30 hover:bg-[var(--cq-surface-secondary)] transition-colors"
            >
              <integration.icon className="w-8 h-8 text-[var(--cq-text-territory)]" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{integration.name}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* AI-Powered Due Diligence */}
      <Section background="muted">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">
              <Brain className="w-3 h-3 mr-1.5" />
              AI-Powered Due Diligence
            </Badge>
            <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
              Ask AI anything about your documents
            </h2>
            <p className="text-lg text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
              Upload your deal documents and let AI instantly answer questions, extract key insights, and accelerate due diligence. No more manual document review.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Ask AI Chatbot",
                "Smart Extraction",
                "Activity Tracking",
                "Secure Sharing",
                "NDA Management",
                "Audit Trails",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-[var(--cq-text-secondary)]">
                  <Sparkles className="w-4 h-4 text-[var(--cq-button-primary)]" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-[var(--cq-stroke-primary)] shadow-lg shadow-black/10 bg-[var(--cq-surface-secondary)]">
            <Image
              src="/duediligence.png"
              alt="AI-powered due diligence"
              width={600}
              height={450}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        </div>
      </Section>

      {/* CTA */}
      <CTASection
        variant="default"
        title="Ready to transform your fundraising?"
        description="Join hundreds of fund managers who are closing deals faster with CQ."
        primaryText="Get started for free"
        primaryHref="https://app.capq.ai/home/"
        secondaryText="Talk to sales"
        secondaryHref="/contact"
      />

      <Footer />
    </main>
  )
}
