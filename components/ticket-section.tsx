"use client"

import { motion } from "framer-motion"
import { Check, Sparkles, Crown, Zap } from "lucide-react"
import { useState } from "react"

const ticketTypes = {
  oneDay: {
    label: "1日パス",
    labelEn: "ONE DAY PASS",
    prices: [
      { type: "大人", price: 7800 },
      { type: "子供", price: 4500 },
      { type: "シニア", price: 5800 },
    ],
    features: [
      "全アトラクション利用可",
      "サイバー・パレード観覧",
      "パーク内Wi-Fi接続",
    ],
    color: "#00F0FF",
    icon: Zap,
  },
  annual: {
    label: "年間パス",
    labelEn: "ANNUAL PASS",
    prices: [
      { type: "大人", price: 48000 },
      { type: "子供", price: 28000 },
      { type: "シニア", price: 38000 },
    ],
    features: [
      "1年間入場し放題",
      "優先レーン利用可",
      "限定グッズ10%OFF",
      "バースデー特典付き",
    ],
    color: "#FF007F",
    icon: Crown,
    popular: true,
  },
}

export function TicketSection() {
  const [selectedPass, setSelectedPass] = useState<"oneDay" | "annual">("oneDay")
  const currentTicket = ticketTypes[selectedPass]

  return (
    <section id="tickets" className="relative py-24 px-4 overflow-hidden scroll-mt-24">
      {/* Background effects */}
      <div className="absolute inset-0 cyber-grid opacity-10" />
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-[#FF007F]/10 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[#00F0FF]/10 rounded-full blur-[200px]" />

      <div className="max-w-5xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#00F0FF] font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
            TICKETS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            入場<span className="text-[#FF007F]">パス</span>の選択
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-[#FF007F] to-[#00F0FF] mx-auto" />
        </motion.div>

        {/* Pass toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="relative bg-muted/30 p-1 rounded-sm border border-border">
            <div 
              className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-sm transition-all duration-300"
              style={{
                left: selectedPass === "oneDay" ? "4px" : "calc(50%)",
                background: selectedPass === "oneDay" ? "#00F0FF" : "#FF007F",
                boxShadow: `0 0 20px ${selectedPass === "oneDay" ? "#00F0FF" : "#FF007F"}60`,
              }}
            />
            <div className="relative flex">
              <button
                onClick={() => setSelectedPass("oneDay")}
                className={`px-8 py-3 font-bold transition-colors duration-300 ${
                  selectedPass === "oneDay" ? "text-background" : "text-foreground"
                }`}
              >
                1日パス
              </button>
              <button
                onClick={() => setSelectedPass("annual")}
                className={`px-8 py-3 font-bold transition-colors duration-300 flex items-center gap-2 ${
                  selectedPass === "annual" ? "text-background" : "text-foreground"
                }`}
              >
                年間パス
                {selectedPass !== "annual" && (
                  <span className="text-xs bg-[#FF007F] text-white px-2 py-0.5 rounded-sm">
                    お得
                  </span>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Ticket cards */}
        <motion.div
          key={selectedPass}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {currentTicket.prices.map((price, index) => (
            <PriceCard
              key={price.type}
              type={price.type}
              price={price.price}
              features={currentTicket.features}
              color={currentTicket.color}
              icon={currentTicket.icon}
              isPopular={currentTicket.popular && index === 0}
              delay={index * 0.1}
            />
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-muted-foreground text-sm mt-8"
        >
          ※ 価格は全て税込です。3歳以下は無料です。
        </motion.p>
      </div>
    </section>
  )
}

function PriceCard({
  type,
  price,
  features,
  color,
  icon: Icon,
  isPopular,
  delay,
}: {
  type: string
  price: number
  features: string[]
  color: string
  icon: React.ElementType
  isPopular?: boolean
  delay: number
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative"
    >
      {/* Popular badge */}
      {isPopular && (
        <div 
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 px-4 py-1 rounded-sm flex items-center gap-1 text-xs font-bold"
          style={{ 
            backgroundColor: color,
            boxShadow: `0 0 20px ${color}60`,
          }}
        >
          <Sparkles className="w-3 h-3" />
          人気No.1
        </div>
      )}

      <div 
        className="relative bg-card border rounded-sm p-6 h-full transition-all duration-500"
        style={{
          borderColor: isHovered ? color : 'var(--border)',
          boxShadow: isHovered ? `0 0 30px ${color}30, inset 0 0 30px ${color}05` : 'none',
        }}
      >
        {/* Header */}
        <div className="text-center mb-6 pb-6 border-b border-border">
          <Icon 
            className="w-8 h-8 mx-auto mb-3"
            style={{ color }}
          />
          <h3 className="text-xl font-bold mb-1">{type}</h3>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-3xl font-bold font-mono" style={{ color }}>
              ¥{price.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3 text-sm">
              <Check className="w-4 h-4 flex-shrink-0" style={{ color }} />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA button */}
        <button 
          className="w-full py-3 rounded-sm font-bold transition-all duration-300 hover:scale-[1.02]"
          style={{
            backgroundColor: isHovered ? color : 'transparent',
            border: `2px solid ${color}`,
            color: isHovered ? '#000' : color,
            boxShadow: isHovered ? `0 0 20px ${color}60` : 'none',
          }}
        >
          選択する
        </button>
      </div>
    </motion.div>
  )
}
