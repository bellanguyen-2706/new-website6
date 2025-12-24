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
import Image from "next/image"
import { Navigation } from "@/components/navigation"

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

        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-32">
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
      <section className="relative bg-[var(--cq-background-brand)] text-white py-20">
        <div className="mx-auto max-w-6xl px-6">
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
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--cq-surface-secondary)]/50 to-transparent h-1/2" />

        <div className="relative mx-auto max-w-6xl px-6">
          {/* Section header */}
          <div className="max-w-2xl mb-16">
            <Badge variant="secondary" className="mb-4">Platform Features</Badge>
            <h2 className="font-serif text-4xl sm:text-5xl mb-4">
              Everything you need to raise capital
            </h2>
            <p className="text-lg text-[var(--cq-text-secondary)]">
              Purpose-built tools for fund managers, asset managers, and placement agents
              working across private equity, hedge funds, and real estate.
            </p>
          </div>

          {/* Features grid */}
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
                className={`group relative p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-primary)] transition-all duration-300 hover:border-[var(--cq-button-primary)]/30 hover:shadow-xl hover:shadow-[var(--cq-button-primary)]/5 ${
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
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">How It Works</Badge>
            <h2 className="font-serif text-4xl sm:text-5xl mb-4">
              From signup to funded in 3 steps
            </h2>
            <p className="text-lg text-[var(--cq-text-secondary)]">
              Get started in minutes. No credit card required.
            </p>
          </div>

          {/* Steps */}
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
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Built For</Badge>
            <h2 className="font-serif text-4xl sm:text-5xl">
              Trusted by alternative investment professionals
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Private Equity", icon: "PE" },
              { title: "Venture Capital", icon: "VC" },
              { title: "Hedge Funds", icon: "HF" },
              { title: "Real Estate", icon: "RE" },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-primary)] text-center hover:bg-[var(--cq-surface-secondary)] transition-colors"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--cq-background-brand)] text-white font-serif text-xl mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/10 text-white border-0">Enterprise Security</Badge>
              <h2 className="font-serif text-4xl sm:text-5xl mb-6">
                Your data, fully protected
              </h2>
              <p className="text-xl text-white/70 mb-8 leading-relaxed">
                CQ ensures top-tier security with SOC 2 compliance, MFA, data encryption,
                and full permission controls. Your data is never used to train AI models.
              </p>
              <Button size="lg" variant="secondary" className="h-12 px-8 bg-white text-[var(--cq-background-brand)] hover:bg-white/90">
                Learn about security
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "SOC 2 Compliant", desc: "Enterprise-grade security standards" },
                { title: "Data Encryption", desc: "End-to-end encryption at rest & transit" },
                { title: "Full Ownership", desc: "You control your data retention" },
                { title: "Permission Controls", desc: "Granular access management" },
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-xl bg-white/5 border border-white/10">
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-white/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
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
                ],
              },
              {
                title: "Company",
                links: [
                  { label: "About", href: "/company" },
                  { label: "Contact", href: "/contact" },
                ],
              },
              {
                title: "Resources",
                links: [
                  { label: "Insights", href: "/resources/insights" },
                  { label: "Glossary", href: "/resources/glossary" },
                  { label: "Database", href: "/resources/database" },
                  { label: "Handbook", href: "/resources/handbook" },
                ],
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
              &copy; {new Date().getFullYear()} CQ. All rights reserved.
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
