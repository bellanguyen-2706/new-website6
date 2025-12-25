import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Database,
  FileText,
  FolderLock,
  LineChart,
  Shield,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Section, SectionHeader } from "@/components/section"
import { FeatureCard } from "@/components/feature-card"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="home" />

      {/* Hero Section */}
      <section className="relative">
        {/* Background grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-40" />

        {/* Gradient orb */}
        <div className="absolute top-20 right-1/4 w-[600px] h-[600px] bg-[var(--cq-button-primary)] rounded-full blur-[150px] opacity-[0.07]" />

        <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="max-w-4xl space-y-8">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 animate-fade-up">
              <Badge
                variant="secondary"
                className="bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0 font-medium"
              >
                <Sparkles className="w-3 h-3 mr-1.5" />
                AI-Powered Platform
              </Badge>
              <span className="text-[var(--cq-text-territory)] text-sm">
                Free to start
              </span>
            </div>

            {/* Main headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.1] animate-fade-up delay-100">
              Close deals{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[var(--cq-button-primary)]">10x faster</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-[var(--cq-badge-blue)] -z-0" />
              </span>
              <br />
              with AI-driven fundraising
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-[var(--cq-text-secondary)] max-w-2xl leading-relaxed animate-fade-up delay-200">
              Access 150,000+ curated investor profiles, generate investment memos instantly,
              and streamline your entire deal workflow — all in one platform built for alternative investments.
            </p>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-4 animate-fade-up delay-300">
              <Button
                asChild
                size="lg"
                className="h-12 px-8 text-base font-medium bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90"
              >
                <Link href="https://app.capq.ai/home/">
                  Start for free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 px-8 text-base font-medium border-[var(--cq-stroke-primary)]"
              >
                <Link href="/contact">Book a demo</Link>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 pt-6 text-sm text-[var(--cq-text-territory)] animate-fade-up delay-400">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>150K+ Investors</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>AI-Powered Matching</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Section background="brand" className="py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            { value: "150K+", label: "Investor Profiles" },
            { value: "10x", label: "Faster Deal Closing" },
            { value: "$50B+", label: "Capital Raised" },
            { value: "500+", label: "Fund Managers" },
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="font-serif text-4xl sm:text-5xl">{stat.value}</div>
              <div className="mt-2 text-white/60 text-sm uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Features Section */}
      <Section>
        <SectionHeader
          badge="Platform Features"
          title="Everything you need to raise capital"
          description="Purpose-built tools for fund managers, asset managers, and placement agents working across private equity, hedge funds, and real estate."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Database,
              title: "AI Investor Database",
              description: "Access 150,000+ curated investor profiles with predictive analytics and investment preferences.",
              highlight: true,
            },
            {
              icon: FileText,
              title: "Investment Memo Generator",
              description: "Generate professional investment memos in seconds with AI-powered document automation.",
            },
            {
              icon: Target,
              title: "Smart Investor Matching",
              description: "AI recommends investors aligned with your deal criteria, strategy, and ticket size.",
            },
            {
              icon: LineChart,
              title: "Deal Pipeline Management",
              description: "Centralize all deals on one platform. Track progress and monitor engagement in real-time.",
            },
            {
              icon: FolderLock,
              title: "Secure Data Rooms",
              description: "AI-enhanced data rooms for due diligence with granular access controls and audit trails.",
            },
            {
              icon: Users,
              title: "LP Relationship Management",
              description: "Manage investor relationships, track communications, and nurture your LP network.",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className={`group relative p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-primary)] transition-all duration-300 hover:border-[var(--cq-button-primary)]/30 hover:shadow-xl hover:shadow-[var(--cq-button-primary)]/5 ${
                feature.highlight ? "md:col-span-2 lg:col-span-1 ring-1 ring-[var(--cq-button-primary)]/20" : ""
              }`}
            >
              <div className={`inline-flex p-3 rounded-xl mb-5 ${
                feature.highlight
                  ? "bg-[var(--cq-button-primary)] text-white"
                  : "bg-[var(--cq-surface-secondary)]"
              }`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed">{feature.description}</p>
              {feature.highlight && (
                <Badge className="absolute top-6 right-6 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
                  Most Popular
                </Badge>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* How it Works Section */}
      <Section background="muted">
        <SectionHeader
          badge="How It Works"
          title="From signup to funded in 3 steps"
          description="Get started in minutes. No credit card required."
          centered
        />

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {[
            {
              step: "01",
              title: "Create your profile",
              description: "Sign up and tell us about your fund strategy, target sectors, and ideal investor profile.",
            },
            {
              step: "02",
              title: "Get matched with investors",
              description: "Our AI analyzes your criteria and surfaces the most relevant investors from our 150K+ database.",
            },
            {
              step: "03",
              title: "Close deals faster",
              description: "Use our tools to generate memos, manage due diligence, and track your entire pipeline.",
            },
          ].map((item, i) => (
            <div key={i} className="relative">
              <div className="font-serif text-7xl text-[var(--cq-stroke-primary)] mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mb-3 tracking-tight">{item.title}</h3>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Use Cases Section */}
      <Section>
        <SectionHeader
          badge="Built For"
          title="Trusted by alternative investment professionals"
          centered
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Private Equity", icon: "PE" },
            { title: "Venture Capital", icon: "VC" },
            { title: "Hedge Funds", icon: "HF" },
            { title: "Real Estate", icon: "RE" },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-primary)] text-center hover:bg-[var(--cq-surface-secondary)] transition-colors"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--cq-background-brand)] text-white font-serif text-xl mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
            </div>
          ))}
        </div>
      </Section>

      {/* AI Data Room Section */}
      <Section background="brand" className="relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-white/10 text-white border-0">AI-Powered Data Room</Badge>
            <h2 className="font-serif text-4xl sm:text-5xl mb-6">
              Ask AI anything about your documents
            </h2>
            <p className="text-xl text-white/70 mb-8 leading-relaxed">
              Upload your deal documents and let AI instantly answer questions, extract key insights,
              and accelerate due diligence. No more manual document review.
            </p>
            <Button asChild size="lg" variant="secondary" className="h-12 px-8 bg-white text-[var(--cq-background-brand)] hover:bg-white/90">
              <Link href="/product">
                Explore data rooms
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { title: "Ask AI Chatbot", desc: "Get instant answers from your documents" },
              { title: "Smart Extraction", desc: "Auto-extract key terms and metrics" },
              { title: "Activity Tracking", desc: "See who viewed what and when" },
              { title: "Secure Sharing", desc: "Granular permissions & NDA tracking" },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-xl bg-white/5 border border-white/10">
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--cq-button-primary)] rounded-full blur-[200px] opacity-[0.05]" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-6">
            Ready to transform your fundraising?
          </h2>
          <p className="text-xl text-[var(--cq-text-secondary)] mb-10 max-w-2xl mx-auto">
            Join 500+ fund managers who are closing deals faster with CQ.
            Start free today — no credit card required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-14 px-10 text-lg font-medium bg-[var(--cq-button-primary)] hover:bg-[var(--cq-button-primary)]/90"
            >
              <Link href="https://app.capq.ai/home/">
                Get started for free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 px-10 text-lg font-medium border-[var(--cq-stroke-primary)]"
            >
              <Link href="/contact">Talk to sales</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
