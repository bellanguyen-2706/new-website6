"use client"

import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { FileText, Search, TrendingUp, BookOpen, Database, BookMarked } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import React from "react"

const productItems = [
  {
    title: "AI Investment Memo Generation",
    href: "/product/memo-generation",
    description: "Generate professional investment memos in seconds with AI.",
    icon: FileText,
  },
  {
    title: "AI Due Diligence",
    href: "/product/due-diligence",
    description: "Streamline your due diligence process with AI-powered insights.",
    icon: Search,
  },
]

const resourceItems = [
  {
    title: "Insights",
    href: "/resources/insights",
    description: "Expertise and trends in alternative investing.",
    icon: TrendingUp,
  },
  {
    title: "Glossary",
    href: "/resources/glossary",
    description: "Comprehensive glossary of alternative investment terms.",
    icon: BookOpen,
  },
  {
    title: "Database",
    href: "/resources/database",
    description: "Access our extensive investor and allocator database.",
    icon: Database,
  },
  {
    title: "The Fund One Handbook",
    href: "/resources/handbook",
    description: "Complete guide for first-time fund managers.",
    icon: BookMarked,
  },
]

interface NavigationProps {
  currentPage?: "home" | "product" | "pricing" | "resources" | "about" | "contact"
}

export function Navigation({ currentPage }: NavigationProps) {
  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--cq-stroke-primary)] bg-background/80 backdrop-blur-lg">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/">
              <Image src="/cq-logo.svg" alt="CQ" width={48} height={48} />
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={cn(
                        "text-sm bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent px-2 h-auto font-normal",
                        currentPage === "product"
                          ? "text-[var(--cq-text-primary)]"
                          : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      )}
                    >
                      Product
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-4">
                        <li>
                          <NavigationMenuLink asChild>
                            <Link
                              href="/product"
                              className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-[var(--cq-surface-secondary)] focus:bg-[var(--cq-surface-secondary)]"
                            >
                              <div className="text-sm font-medium leading-none mb-1">Product Overview</div>
                              <p className="text-sm leading-snug text-[var(--cq-text-secondary)]">
                                Explore all CQ features and capabilities
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        {productItems.map((item) => (
                          <li key={item.href}>
                            <NavigationMenuLink asChild>
                              <Link
                                href={item.href}
                                className="flex items-start gap-3 select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-[var(--cq-surface-secondary)] focus:bg-[var(--cq-surface-secondary)]"
                              >
                                <div className="mt-0.5 p-2 rounded-lg bg-[var(--cq-badge-blue)]">
                                  <item.icon className="h-4 w-4 text-[var(--cq-button-primary)]" />
                                </div>
                                <div>
                                  <div className="text-sm font-medium leading-none mb-1">{item.title}</div>
                                  <p className="text-sm leading-snug text-[var(--cq-text-secondary)]">
                                    {item.description}
                                  </p>
                                </div>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <Link
                href="/pricing"
                className={cn(
                  "text-sm transition-colors",
                  currentPage === "pricing"
                    ? "text-[var(--cq-text-primary)] font-medium"
                    : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                )}
              >
                Pricing
              </Link>

              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={cn(
                        "text-sm bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent px-2 h-auto font-normal",
                        currentPage === "resources"
                          ? "text-[var(--cq-text-primary)]"
                          : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      )}
                    >
                      Resources
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-4">
                        <li>
                          <NavigationMenuLink asChild>
                            <Link
                              href="/resources"
                              className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-[var(--cq-surface-secondary)] focus:bg-[var(--cq-surface-secondary)]"
                            >
                              <div className="text-sm font-medium leading-none mb-1">Resources Overview</div>
                              <p className="text-sm leading-snug text-[var(--cq-text-secondary)]">
                                Guides, templates, and best practices
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        {resourceItems.map((item) => (
                          <li key={item.href}>
                            <NavigationMenuLink asChild>
                              <Link
                                href={item.href}
                                className="flex items-start gap-3 select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-[var(--cq-surface-secondary)] focus:bg-[var(--cq-surface-secondary)]"
                              >
                                <div className="mt-0.5 p-2 rounded-lg bg-[var(--cq-badge-blue)]">
                                  <item.icon className="h-4 w-4 text-[var(--cq-button-primary)]" />
                                </div>
                                <div>
                                  <div className="text-sm font-medium leading-none mb-1">{item.title}</div>
                                  <p className="text-sm leading-snug text-[var(--cq-text-secondary)]">
                                    {item.description}
                                  </p>
                                </div>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              <Link
                href="/company"
                className={cn(
                  "text-sm transition-colors",
                  currentPage === "about"
                    ? "text-[var(--cq-text-primary)] font-medium"
                    : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                )}
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className={cn(
                  "text-sm transition-colors",
                  currentPage === "contact"
                    ? "text-[var(--cq-text-primary)] font-medium"
                    : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                )}
              >
                Contact
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-sm" asChild>
              <Link href="https://app.capq.ai/home/" target="_blank" rel="noopener noreferrer">
                Log in
              </Link>
            </Button>
            <Button size="sm" className="text-sm bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90" asChild>
              <Link href="/contact">
                Book a demo
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
