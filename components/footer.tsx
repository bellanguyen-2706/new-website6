import Link from "next/link"
import Image from "next/image"

const footerLinks = [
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
]

export function Footer() {
  return (
    <footer className="border-t border-[var(--cq-stroke-primary)] py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="col-span-2 md:col-span-1">
            <Image
              src="/cq-logo.svg"
              alt="CQ"
              width={56}
              height={56}
              className="mb-4"
            />
            <p className="text-sm text-[var(--cq-text-territory)] max-w-xs">
              AI-powered fundraising platform for alternative investments.
            </p>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <div className="font-semibold mb-4 text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                {col.title}
              </div>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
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

        {/* Bottom Bar */}
        <div className="flex flex-col items-start md:items-center pt-8 border-t border-[var(--cq-stroke-secondary)] gap-3">
          <p className="text-sm text-[var(--cq-text-territory)] text-left md:text-center w-full">
            Copyright &copy; {new Date().getFullYear()} Developed by Renn Labs
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 w-full md:justify-center">
            <Link
              href="/privacy-policy"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/california-privacy-notice"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              California Privacy Notice
            </Link>
            <Link
              href="/cookie-policy"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              Cookie Policy
            </Link>
            <Link
              href="/data-processing-agreement"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              Data Processing Agreement
            </Link>
            <Link
              href="/platform-agreement"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              Platform Agreement
            </Link>
            <Link
              href="/terms-of-service"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
