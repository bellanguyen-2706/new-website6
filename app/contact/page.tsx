"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ArrowRight,
  Building2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const firmTypes = [
  "Asset Management Firm",
  "Endowment/Foundation",
  "Family Office",
  "Hedge Fund",
  "Private Equity",
  "Venture Capital",
  "Corporate",
  "Other",
]

export default function ContactPage() {
  const [firmType, setFirmType] = useState("")
  const [purpose, setPurpose] = useState("")
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("submitting")
    setError(null)

    const form = event.currentTarget
    const formData = new FormData(form)

    if (!firmType || !purpose) {
      setStatus("error")
      setError("Please select firm type and purpose.")
      return
    }

    formData.set("firmType", firmType)
    formData.set("purpose", purpose)

    const payload = Object.fromEntries(formData.entries())

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        throw new Error("Request failed")
      }

      setStatus("success")
      form.reset()
      setFirmType("")
      setPurpose("")
    } catch (err) {
      console.error(err)
      setStatus("error")
      setError("Sorry, something went wrong. Please try again.")
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="contact" />

      {/* Hero */}
      <section className="relative py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              <MessageSquare className="w-3 h-3 mr-1.5" />
              Get in Touch
            </Badge>
            <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed">
              At CQ, we&apos;re redefining how investment professionals access and leverage data.
              Whether you&apos;re exploring the platform, have a question, or want to discuss how
              CQ can fit into your workflow, we&apos;re here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="font-serif text-3xl tracking-tight mb-2">Send us a message</h2>
              <p className="text-[var(--cq-text-secondary)] mb-8">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      placeholder="John"
                      required
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      placeholder="Doe"
                      required
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Business Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="john@company.com"
                      required
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="jobTitle">Job Title</Label>
                    <Input
                      id="jobTitle"
                      name="jobTitle"
                      placeholder="Managing Partner"
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name *</Label>
                    <Input
                      id="company"
                      name="company"
                      placeholder="Acme Capital"
                      required
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website">Company Website</Label>
                    <Input
                      id="website"
                      name="website"
                      placeholder="https://acmecapital.com"
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firmType">Firm Type *</Label>
                    <Select value={firmType} onValueChange={setFirmType}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select firm type" />
                      </SelectTrigger>
                      <SelectContent>
                        {firmTypes.map((type) => (
                          <SelectItem key={type} value={type.toLowerCase().replace(/\s+/g, "-")}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="linkedin">LinkedIn Profile URL</Label>
                    <Input
                      id="linkedin"
                      name="linkedin"
                      placeholder="https://linkedin.com/in/johndoe"
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="purpose">What can we help you with? *</Label>
                  <Select value={purpose} onValueChange={setPurpose}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="demo">Book a demo</SelectItem>
                      <SelectItem value="pricing">Ask about pricing</SelectItem>
                      <SelectItem value="support">Technical support</SelectItem>
                      <SelectItem value="partnership">Partnership inquiry</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us more about your needs..."
                    rows={5}
                    className="resize-none"
                  />
                </div>

                <input type="hidden" name="firmType" value={firmType} />
                <input type="hidden" name="purpose" value={purpose} />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto h-14 px-10 text-base bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90 disabled:opacity-60"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Sending..." : "Send message"}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                {status === "success" && (
                  <p className="text-sm text-[var(--cq-text-secondary)]">Thanks! We&apos;ll be in touch shortly.</p>
                )}
                {status === "error" && error && (
                  <p className="text-sm text-red-600">{error}</p>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h3 className="font-semibold text-lg mb-6">Contact Information</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-background border border-[var(--cq-stroke-primary)]">
                      <Building2 className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Office</p>
                      <p className="text-sm text-[var(--cq-text-secondary)]">
                        Renn Labs<br />
                        Florida Atlantic Blvd<br />
                        Boca Raton, FL 33431<br />
                        United States
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-background border border-[var(--cq-stroke-primary)]">
                      <Mail className="w-5 h-5 text-[var(--cq-button-primary)]" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Email</p>
                      <p className="text-sm text-[var(--cq-text-secondary)]">
                        General inquiries:<br />
                        <a href="mailto:info@capq.ai" className="text-[var(--cq-text-link)] hover:underline">
                          info@capq.ai
                        </a>
                      </p>
                      <p className="text-sm text-[var(--cq-text-secondary)] mt-2">
                        Support requests:<br />
                        <a href="mailto:support@capq.ai" className="text-[var(--cq-text-link)] hover:underline">
                          support@capq.ai
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
                <div className="space-y-3">
                  <Link
                    href="/pricing"
                    className="flex items-center gap-2 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                    View pricing plans
                  </Link>
                  <Link
                    href="/resources"
                    className="flex items-center gap-2 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                    Browse resources
                  </Link>
                  <Link
                    href="/company"
                    className="flex items-center gap-2 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                    Learn about us
                  </Link>
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-[var(--cq-background-brand)] text-white">
                <h3 className="font-semibold text-lg mb-2">Need immediate help?</h3>
                <p className="text-sm text-white/70 mb-4">
                  Schedule a call with our team to get started with CQ today.
                </p>
                <Button
                  variant="secondary"
                  className="bg-white text-[var(--cq-background-brand)] hover:bg-white/90"
                >
                  Schedule a call
                </Button>
              </div>
            </div>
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
