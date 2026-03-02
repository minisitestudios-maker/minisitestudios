"use client"

import React, { useEffect, useMemo, useState, useCallback } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

function normalize(url: string): string {
  const s = url.replace(/\/+$/, "") || "/"
  return s.startsWith("/") ? s : "/" + s
}

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
}

export function NavBar({ items, className }: NavBarProps) {
  const pathname = usePathname()
  const [hash, setHash] = useState("")

  const syncHash = useCallback(() => {
    if (typeof window === "undefined") return
    setHash(window.location.hash || "")
  }, [])

  // Sync on mount, pathname change, hashchange, and popstate (back/forward)
  useEffect(() => {
    syncHash()
    window.addEventListener("hashchange", syncHash)
    window.addEventListener("popstate", syncHash)
    return () => {
      window.removeEventListener("hashchange", syncHash)
      window.removeEventListener("popstate", syncHash)
    }
  }, [pathname, syncHash])

  // Next.js Link hash navigation does NOT fire hashchange when pathname stays "/"
  // Poll hash when on homepage to catch Pricing <-> FAQ switches
  useEffect(() => {
    if (pathname !== "/") return
    const id = setInterval(syncHash, 150)
    return () => clearInterval(id)
  }, [pathname, syncHash])

  const activeName = useMemo(() => {
    if (!items?.length) return ""
    const current = normalize(pathname + (hash || ""))
    const match = items.find((i) => {
      if (!i.url) return false
      const itemUrl = normalize(i.url)
      if (itemUrl.includes("#")) {
        return current === itemUrl
      }
      return pathname === itemUrl || pathname.startsWith(itemUrl + "/")
    })
    return match?.name ?? ""
  }, [items, pathname, hash])

  if (!items?.length) return null

  return (
    <div
      className={cn(
        "fixed bottom-0 sm:top-0 left-1/2 -translate-x-1/2 z-50 mb-0 sm:mb-6 sm:pt-6 pb-[env(safe-area-inset-bottom)] sm:pb-0 pointer-events-none",
        className,
      )}
    >
      <div className="pointer-events-auto flex items-center gap-3 bg-background/5 border border-border backdrop-blur-lg py-1 px-1 rounded-full shadow-lg">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeName === item.name

          return (
            <Link
              key={item.name}
              href={item.url}
              onClick={() => {
                // Next.js Link hash nav doesn't fire hashchange; sync after click
                requestAnimationFrame(() => syncHash())
                setTimeout(syncHash, 0)
              }}
              className={cn(
                "relative cursor-pointer text-sm font-semibold px-6 py-2 rounded-full transition-colors",
                "text-foreground/80 hover:text-primary",
                isActive && "bg-muted text-primary",
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.5} />
              </span>

              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-primary/5 rounded-full -z-10"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-t-full">
                    <div className="absolute w-12 h-6 bg-primary/20 rounded-full blur-md -top-2 -left-2" />
                    <div className="absolute w-8 h-6 bg-primary/20 rounded-full blur-md -top-1" />
                    <div className="absolute w-4 h-4 bg-primary/20 rounded-full blur-sm top-0 left-2" />
                  </div>
                </motion.div>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
