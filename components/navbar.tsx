"use client"

import { LayoutGrid, FolderKanban, DollarSign, HelpCircle, Phone } from "lucide-react"
import { NavBar } from "@/components/ui/tubelight-navbar"
import { siteConfig } from "@/config/siteConfig"

export function AppNavBar() {
  const navItems = [
    { name: "Services", url: "/services", icon: LayoutGrid },
    { name: "Work", url: "/work", icon: FolderKanban },
    { name: "Pricing", url: "/#pricing", icon: DollarSign },
    { name: "FAQ", url: "/#faq", icon: HelpCircle },
    { name: siteConfig.navCtaLabel, url: "/contact", icon: Phone },
  ]

  return <NavBar items={navItems} />
}
