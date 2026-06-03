"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Clock, Ticket, ShieldCheck, Smartphone } from "lucide-react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TicketSection } from "@/components/ticket-section"

const notes = [
  {
    icon: Smartphone,
    title: "スマホで入場",
    description: "購入後に発行されるQRコードで、そのままゲートを通過できます。",
  },
  {
    icon: ShieldCheck,
    title: "安心の返金保証",
    description: "悪天候による休園時は、未使用チケットを全額返金いたします。",
  },
  {
    icon: Clock,
    title: "当日券もOK",
    description: "事前予約がおすすめですが、当日でもオンライン購入が可能です。",
  },
]

export default function TicketsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />

      <section className="relative pt-32 pb-12 px-4 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 cyber-grid opacity-10" />
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#FF007F]/10 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#00F0FF]/10 rounded-full blur-[200px]" />

        <div className="max-w-7xl mx-auto relative">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-[#00F0FF] transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              ホームに戻る
            </Link>
          </motion.div>

          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-[#00F0FF] font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
              BUY TICKETS
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              チケット<span className="text-[#FF007F]">購入</span>
            </h1>
            <div className="w-24 h-[2px] bg-gradient-to-r from-[#FF007F] to-[#00F0FF] mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              プランを選んで、NEO-TOKYO PARKの没入体験へ。
              <br className="hidden md:block" />
              オンライン購入なら、待ち時間なしでスムーズに入場できます。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reuse the ticket pricing section */}
      <TicketSection />

      {/* Purchase notes */}
      <section className="relative pb-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {notes.map((note, index) => {
              const Icon = note.icon
              return (
                <motion.div
                  key={note.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card border border-border rounded-sm p-6"
                >
                  <div className="w-12 h-12 rounded-sm flex items-center justify-center mb-4 bg-[#00F0FF]/10 border border-[#00F0FF]/30">
                    <Icon className="w-6 h-6 text-[#00F0FF]" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{note.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {note.description}
                  </p>
                </motion.div>
              )
            })}
          </div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-16"
          >
            <a
              href="#tickets"
              className="inline-flex items-center gap-2 px-10 py-4 bg-[#FF007F] text-white font-bold text-lg rounded-sm hover:scale-105 transition-transform"
              style={{ boxShadow: "0 0 30px #FF007F40" }}
            >
              <Ticket className="w-5 h-5" />
              パスを選んで購入する
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
