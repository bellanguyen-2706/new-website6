import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Metadata } from "next"
import { Footer } from "@/components/footer"
import {
  Building2,
  Calendar,
  ChevronRight,
  ExternalLink,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Search,
  Shield,
  Target,
  Twitter,
  Users,
  Briefcase,
  Award,
  TrendingUp,
  Heart,
  FileText,
  ArrowRight,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import {
  getAllCompanySlugs,
  getCompanyBySlug,
  getSimilarCompanies,
  type Company,
} from "@/lib/companies"

interface PageProps {
  params: Promise<{ slug: string }>
}

// Generate static params for all companies
export async function generateStaticParams() {
  const slugs = getAllCompanySlugs()
  return slugs.map((slug) => ({ slug }))
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const company = getCompanyBySlug(slug)

  if (!company) {
    return {
      title: "Company Not Found | CQ Database",
    }
  }

  return {
    title: `${company.name} | CQ Investor Database`,
    description: company.description.slice(0, 160),
    openGraph: {
      title: `${company.name} | CQ Investor Database`,
      description: company.description.slice(0, 160),
      type: "website",
    },
  }
}

export default async function CompanyProfilePage({ params }: PageProps) {
  const { slug } = await params
  const company = getCompanyBySlug(slug)

  if (!company) {
    notFound()
  }

  const similarCompanies = getSimilarCompanies(company.similar_firms)

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero Banner */}
      <section className="relative py-12 md:py-16 bg-gradient-to-br from-[var(--cq-background-brand)] to-[#1a365d] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="relative mx-auto max-w-6xl px-6">
          <p className="text-white/80 text-lg md:text-xl mb-2">
            Smart deals start with the right connections
          </p>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium">
            Find the investors who can fund your vision.
          </h1>
        </div>
      </section>

      {/* Company Header */}
      <section className="py-8 md:py-12 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mb-6">
            <Link href="/" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/resources/database" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Database
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[var(--cq-text-primary)]">{company.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              {/* Company Logo & Name */}
              <div className="flex items-center gap-4 mb-4">
                {company.logo_url ? (
                  <Image
                    src={company.logo_url}
                    alt={company.name}
                    width={64}
                    height={64}
                    className="rounded-lg border border-[var(--cq-stroke-primary)]"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] flex items-center justify-center">
                    <Building2 className="w-8 h-8 text-[var(--cq-text-territory)]" />
                  </div>
                )}
                <div>
                  <h1 className="font-serif text-2xl md:text-3xl font-medium">{company.name}</h1>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {company.firm_types.map((type, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-[var(--cq-text-secondary)] leading-relaxed max-w-2xl">
                {company.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              {company.contact_information.linkedin && (
                <Button asChild variant="outline" size="sm">
                  <a
                    href={company.contact_information.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </a>
                </Button>
              )}
              {company.contact_information.website && (
                <Button asChild variant="outline" size="sm">
                  <a
                    href={company.contact_information.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    Website
                  </a>
                </Button>
              )}
              <Button variant="ghost" size="sm" className="text-[var(--cq-text-territory)]">
                <Pencil className="w-4 h-4 mr-2" />
                Suggest an edit
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content - Two Column Layout */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Column - Overview & Management */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview Section */}
              <div className="p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/20">
                <h2 className="font-serif text-xl md:text-2xl font-medium mb-6 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[var(--cq-button-primary)]/10">
                    <FileText className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  </div>
                  Overview
                </h2>

                <div className="grid sm:grid-cols-2 gap-6">
                  {company.establishment_year && (
                    <InfoItem
                      icon={<Calendar className="w-4 h-4" />}
                      label="Establishment Year"
                      value={company.establishment_year}
                    />
                  )}
                  {company.mission && (
                    <InfoItem
                      icon={<Target className="w-4 h-4" />}
                      label="Mission"
                      value={company.mission}
                      fullWidth
                    />
                  )}
                  {company.overview.values && (
                    <InfoItem
                      icon={<Heart className="w-4 h-4" />}
                      label="Values"
                      value={company.overview.values}
                    />
                  )}
                  {company.overview.ownership && (
                    <InfoItem
                      icon={<Building2 className="w-4 h-4" />}
                      label="Ownership"
                      value={company.overview.ownership}
                    />
                  )}
                  {company.investment_roles.length > 0 && (
                    <InfoItem
                      icon={<Briefcase className="w-4 h-4" />}
                      label="Investment Roles"
                      value={company.investment_roles.join(", ")}
                    />
                  )}
                  {company.overview.demographics && (
                    <InfoItem
                      icon={<Users className="w-4 h-4" />}
                      label="Participant Demographics"
                      value={company.overview.demographics}
                    />
                  )}
                  {company.overview.risk_tolerance && (
                    <InfoItem
                      icon={<TrendingUp className="w-4 h-4" />}
                      label="Risk Tolerance"
                      value={company.overview.risk_tolerance}
                    />
                  )}
                  {company.overview.case_studies && (
                    <InfoItem
                      icon={<FileText className="w-4 h-4" />}
                      label="References / Case Studies"
                      value={company.overview.case_studies}
                      fullWidth
                    />
                  )}
                </div>
              </div>

              {/* Management / Track Record Section */}
              <div className="p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/20">
                <h2 className="font-serif text-xl md:text-2xl font-medium mb-6 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[var(--cq-button-primary)]/10">
                    <Award className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  </div>
                  Management & Track Record
                </h2>

                <div className="space-y-6">
                  {company.track_record.team_experience && (
                    <InfoItem
                      icon={<Users className="w-4 h-4" />}
                      label="Team Experience"
                      value={company.track_record.team_experience}
                      fullWidth
                    />
                  )}
                  {company.track_record.notable_achievements && (
                    <InfoItem
                      icon={<Award className="w-4 h-4" />}
                      label="Notable Achievements"
                      value={company.track_record.notable_achievements}
                      fullWidth
                    />
                  )}
                  {company.track_record.project_track_record && (
                    <InfoItem
                      icon={<TrendingUp className="w-4 h-4" />}
                      label="Project Track Record"
                      value={company.track_record.project_track_record}
                      fullWidth
                    />
                  )}
                  {company.investment_philosophy && (
                    <InfoItem
                      icon={<Target className="w-4 h-4" />}
                      label="Investment Philosophy"
                      value={company.investment_philosophy}
                      fullWidth
                    />
                  )}
                </div>
              </div>

              {/* Investment Strategies */}
              {company.investment_strategies.length > 0 && (
                <div className="p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/20">
                  <h2 className="font-serif text-xl md:text-2xl font-medium mb-6 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[var(--cq-button-primary)]/10">
                      <TrendingUp className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    </div>
                    Investment Strategies
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {company.investment_strategies.map((strategy, i) => (
                      <Badge key={i} variant="outline" className="px-4 py-2">
                        {strategy}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQ Section */}
              {company.faq.length > 0 && (
                <div className="p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/20">
                  <h2 className="font-serif text-xl md:text-2xl font-medium mb-6">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-6">
                    {company.faq.map((item, i) => (
                      <div key={i} className="border-b border-[var(--cq-stroke-primary)] pb-6 last:border-0 last:pb-0">
                        <h3 className="font-medium text-[var(--cq-text-primary)] mb-2">
                          {item.question}
                        </h3>
                        <p className="text-[var(--cq-text-secondary)] text-sm leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Contact & Legal */}
            <div className="space-y-6">
              {/* Legal & Compliance */}
              {company.legal_and_compliance.registration && (
                <div className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/20">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    Legal & Compliance
                  </h3>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    {company.legal_and_compliance.registration}
                  </p>
                  {company.legal_and_compliance.compliance_notes && (
                    <p className="text-sm text-[var(--cq-text-territory)] mt-2">
                      {company.legal_and_compliance.compliance_notes}
                    </p>
                  )}
                </div>
              )}

              {/* Contact Information */}
              <div className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/20">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  Contact Information
                </h3>
                <div className="space-y-4">
                  {company.contact_information.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 mt-1 text-[var(--cq-text-territory)]" />
                      <a
                        href={`mailto:${company.contact_information.email}`}
                        className="text-sm text-[var(--cq-text-link)] hover:underline break-all"
                      >
                        {company.contact_information.email}
                      </a>
                    </div>
                  )}
                  {company.contact_information.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 mt-1 text-[var(--cq-text-territory)]" />
                      <a
                        href={`tel:${company.contact_information.phone}`}
                        className="text-sm text-[var(--cq-text-secondary)]"
                      >
                        {company.contact_information.phone}
                      </a>
                    </div>
                  )}
                  {company.contact_information.twitter && (
                    <div className="flex items-start gap-3">
                      <Twitter className="w-4 h-4 mt-1 text-[var(--cq-text-territory)]" />
                      <a
                        href={company.contact_information.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[var(--cq-text-link)] hover:underline"
                      >
                        Twitter
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Address with Map Placeholder */}
              {company.contact_information.address && (
                <div className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/20">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    Address
                  </h3>
                  <p className="text-sm text-[var(--cq-text-secondary)] mb-4">
                    {company.contact_information.address}
                  </p>
                  {/* Map placeholder */}
                  <div className="aspect-video rounded-lg bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] flex items-center justify-center">
                    <div className="text-center text-[var(--cq-text-territory)]">
                      <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-xs">Map view</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Similar Investor Firms */}
              {(similarCompanies.length > 0 || company.similar_firms.length > 0) && (
                <div className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/20">
                  <h3 className="font-semibold mb-4">Similar Investor Firms</h3>
                  <ul className="space-y-3">
                    {similarCompanies.length > 0 ? (
                      similarCompanies.slice(0, 5).map((firm) => (
                        <li key={firm.id}>
                          <Link
                            href={`/resources/database/${firm.slug}`}
                            className="flex items-center justify-between text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-button-primary)] transition-colors group"
                          >
                            <span>{firm.name}</span>
                            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Link>
                        </li>
                      ))
                    ) : (
                      company.similar_firms.slice(0, 5).map((firmName, i) => (
                        <li key={i} className="text-sm text-[var(--cq-text-secondary)]">
                          {firmName}
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* View Full Profile CTA */}
      <section className="py-12 md:py-16 bg-[var(--cq-surface-secondary)]/30 border-y border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-medium mb-4">
            View Full Company Profile
          </h2>
          <p className="text-[var(--cq-text-secondary)] mb-6 max-w-xl mx-auto">
            Get complete access to {company.name}&apos;s investment history, team details, portfolio companies, and more.
          </p>
          <Button size="lg" className="bg-[var(--cq-button-primary)] hover:bg-[var(--cq-button-primary)]/90">
            Request Full Profile
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Search Firms Section */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-medium mb-4">
              Search firms
            </h2>
            <p className="text-[var(--cq-text-secondary)]">
              Explore our database of 40,000+ investment firms
            </p>
          </div>
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--cq-text-territory)]" />
            <input
              type="text"
              placeholder="Search firms..."
              className="w-full h-14 pl-12 pr-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-background focus:outline-none focus:ring-2 focus:ring-[var(--cq-button-primary)]/20 focus:border-[var(--cq-button-primary)]"
            />
          </div>
          <div className="text-center mt-6">
            <Link
              href="/resources/database"
              className="text-sm text-[var(--cq-text-link)] hover:underline"
            >
              Browse all firms →
            </Link>
          </div>
        </div>
      </section>

      {/* Want Full Database CTA */}
      <section className="py-16 md:py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">
            Want the full database?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Get complete access to our database of 40,000+ investment firms with detailed profiles, contact information, and investment preferences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[var(--cq-background-brand)] hover:bg-white/90">
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
              Book a Demo
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

// Helper component for info items
function InfoItem({
  icon,
  label,
  value,
  fullWidth = false,
}: {
  icon: React.ReactNode
  label: string
  value: string
  fullWidth?: boolean
}) {
  return (
    <div className={fullWidth ? "sm:col-span-2" : ""}>
      <div className="flex items-center gap-2 text-xs text-[var(--cq-text-territory)] uppercase tracking-wider mb-1">
        {icon}
        {label}
      </div>
      <p className="text-sm text-[var(--cq-text-primary)] leading-relaxed">{value}</p>
    </div>
  )
}
