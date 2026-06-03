"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Ticket, Map, Home, Clock, Info } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"

const navItems = [
  { href: "/", label: "ホーム", icon: Home },
  { href: "/attractions", label: "アトラクション", icon: Info },
  { href: "/map", label: "パークマップ", icon: Map },
  { href: "/tickets", label: "チケット購入", icon: Ticket },
]

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : ""
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold">
                <span className="text-[#FF007F]">NEO-TOKYO</span>{" "}
                <span className="text-[#00F0FF]">PARK</span>
              </span>
            </Link>

            {/* Desktop navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-4 py-2 font-medium text-sm transition-colors duration-300 ${
                      isActive ? "text-[#00F0FF]" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00F0FF]"
                        style={{ boxShadow: "0 0 10px #00F0FF" }}
                      />
                    )}
                  </Link>
                )
              })}
            </div>

            {/* CTA Button */}
            <Link
              href="/tickets"
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#FF007F] text-white text-sm font-bold rounded-sm hover:scale-105 transition-transform"
              style={{ boxShadow: "0 0 20px #FF007F40" }}
            >
              <Ticket className="w-4 h-4" />
              今すぐ予約
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-foreground"
              aria-label="メニュー"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-background/95 backdrop-blur-md" />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-card border-l border-border p-6 pt-20"
            >
              <div className="space-y-2">
                {navItems.map((item, index) => {
                  const isActive = pathname === item.href
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-4 px-4 py-4 rounded-sm transition-all duration-300 ${
                          isActive
                            ? "bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30"
                            : "text-foreground hover:bg-muted/50"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    </motion.div>
                  )
                })}
              </div>

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8"
              >
                <Link
                  href="/tickets"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-[#FF007F] text-white font-bold rounded-sm"
                  style={{ boxShadow: "0 0 30px #FF007F40" }}
                >
                  <Ticket className="w-5 h-5" />
                  今すぐ予約
                </Link>
              </motion.div>

              {/* Operating hours */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 p-4 border border-border rounded-sm"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Clock className="w-4 h-4 text-[#00F0FF]" />
                  本日の営業時間
                </div>
                <p className="text-lg font-mono font-bold text-[#39FF14]">10:00 - 22:00</p>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
