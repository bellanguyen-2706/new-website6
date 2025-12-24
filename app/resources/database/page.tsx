import { Badge } from "@/components/ui/badge"
import { Database, Search } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const firmsByLetter: Record<string, string[]> = {
  "A": [
    "A ANTHONY CORPORATE LIMITED",
    "A Fin Management Llc",
    "A Plus Finance",
    "A Smarter Way To Invest, Inc.",
    "A-6684",
    "A-Force Ventures",
    "A-Grade Management Llc",
    "A-Level Capital",
    "A-Venture",
    "A. Ahlström Oy",
    "A. N. Culbertson & Company, Inc.",
    "A. Walker & Co, Llc",
    "A.Capital Ventures",
    "A.G. Hill Partners, LLC",
    "A.G.P / Alliance Global Partners",
    "A.I. First Alabama",
    "A.J. Ventures",
    "A.P. Moller Holding",
    "A.R.T. Advisors, Llc",
    "A.W. Jones",
    "A'Z Angels",
    "A*",
    "A/O (now noa)",
    "A/VENTUM Financial Planning GmbH",
    "A&G Global Investors",
    "A&M Capital Europe",
    "A&M Capital Partners",
    "A&M Partners",
  ],
  "B": [
    "B & Capital",
    "B Capital",
    "B Capital Group",
    "B Corp Fund",
    "B Current Impact Investment Inc.",
    "B Dash Ventures Inc.",
    "B Heroes",
    "B Ventures",
    "B-29 Investments, LP",
    "B-Engine",
    "B-FLEXION",
    "B-FORE Capital",
    "B. Amsterdam",
    "B. Riley Financial",
    "B. Riley Wealth Advisors, Inc.",
    "B. Riley Wealth Portfolio Advisers, Llc",
    "B. Riley Wealth Private Shares",
    "B. Zaitz & Sons LLC",
    "B.A",
    "B.A. Schrock Wealth Management",
    "B.B. Graham and Company, Inc.",
    "B.group S.p.A.",
    "B.I.G. Capital LLC",
    "B.P. Marsh & Partners PLC",
    "B&C-Gruppe",
    "B&G Capital",
    "B&I Capital Ag",
    "B&P Beerli & Partner AG",
    "B&Partners.co",
    "B12 Capital Partners",
    "B2BStars",
  ],
  "C": [
    "C Advisory: International Tax | Fund Structuring | Angel Investing",
    "C Cubed Capital Partners, Llc",
    "C Squared Fund",
    "C Ventures",
    "C Worldwide Asset Management Fondsmaeglerselskab A/S",
    "C-Bridge Capital Investment Management, Ltd.",
    "C-lii Investment Management Llc",
    "C-Quadrat Investment Group",
    "C. Deilmann GmbH & Co. KG",
    "C.A. Jones Management Group, LLC",
    "C.J. Lawrence",
    "C.M. Capital Advisors",
    "C.M. Capital Corporation",
    "C.M.Bidwell & Associates Ltd",
    "C.W. O'Conner Wealth Advisors, Inc.",
    "C&C Alpha Group",
    "C&S Investment",
    "C&Venture Partners",
    "C10 Labs",
    "C2 Capital",
    "C2 Capital Partners",
    "C2 Ventures",
    "C23 Ventures GmbH",
    "C2C Wealth Management, Llc",
  ],
  "#": [
    "#1seed",
    "#ANGELS (Hashtag ANGELS)",
    "#STARTUPNATION TO MITTELSTAND",
  ],
  "&": [
    "&Wealth Partners",
  ],
}

const alphabetLinks = ["#", "&", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]

export default function DatabasePage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero */}
      <section className="relative py-16 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-6">
              Browse firms
            </h1>

            {/* Search */}
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--cq-text-territory)]" />
              <input
                type="text"
                placeholder="Search firms..."
                className="w-full h-12 pl-12 pr-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-background focus:outline-none focus:ring-2 focus:ring-[var(--cq-button-primary)]/20 focus:border-[var(--cq-button-primary)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Firms Directory */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12">
            {Object.entries(firmsByLetter).map(([letter, firms]) => (
              <div key={letter} id={letter} className="scroll-mt-24">
                <h2 className="font-serif text-2xl font-semibold mb-4 text-[var(--cq-text-primary)]">
                  {letter}
                </h2>
                <ul className="space-y-2">
                  {firms.map((firm, i) => (
                    <li key={i}>
                      <Link
                        href="#"
                        className="text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-button-primary)] transition-colors"
                      >
                        {firm}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Alphabet Quick Navigation */}
          <div className="mt-16 pt-8 border-t border-[var(--cq-stroke-primary)]">
            <div className="flex flex-wrap justify-center gap-2">
              {alphabetLinks.map((letter) => (
                <a
                  key={letter}
                  href={`#${letter}`}
                  className="w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium text-[var(--cq-text-secondary)] hover:bg-[var(--cq-surface-secondary)] hover:text-[var(--cq-text-primary)] transition-colors border border-[var(--cq-stroke-primary)]"
                >
                  {letter}
                </a>
              ))}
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
