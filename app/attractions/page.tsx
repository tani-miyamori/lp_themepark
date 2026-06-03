"use client"

import { motion } from "framer-motion"
import { Zap, Gamepad2, Rocket, Clock, Star, Timer, MapPin, ArrowLeft } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { allAttractions } from "@/components/attractions-section"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const areas = ["すべて", "ネオン・シティ", "デジタル・アリーナ", "スペース・ゾーン"]

const iconMap: Record<string, React.ElementType> = {
  Zap,
  Gamepad2,
  Rocket,
}

export default function AttractionsPage() {
  const [selectedArea, setSelectedArea] = useState("すべて")
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const filteredAttractions = selectedArea === "すべて"
    ? allAttractions
    : allAttractions.filter(a => a.area === selectedArea)

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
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

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-[#00F0FF] font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
              ALL ATTRACTIONS
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              全<span className="text-[#FF007F]">アトラクション</span>一覧
            </h1>
            <div className="w-24 h-[2px] bg-gradient-to-r from-[#FF007F] to-[#00F0FF] mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              NEO-TOKYO PARKには{allAttractions.length}種類のアトラクションがあります。
              エリアごとに絞り込んで、お気に入りを見つけてください。
            </p>
          </motion.div>

          {/* Area filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {areas.map((area) => (
              <button
                key={area}
                onClick={() => setSelectedArea(area)}
                className={`px-6 py-3 rounded-sm font-medium text-sm transition-all duration-300 ${
                  selectedArea === area
                    ? "bg-[#00F0FF] text-background"
                    : "border border-border text-muted-foreground hover:border-[#00F0FF] hover:text-[#00F0FF]"
                }`}
                style={{
                  boxShadow: selectedArea === area ? "0 0 20px #00F0FF60" : "none",
                }}
              >
                {area}
              </button>
            ))}
          </motion.div>

          {/* Attractions grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredAttractions.map((attraction, index) => {
              const Icon = attraction.icon
              const isHovered = hoveredId === attraction.id

              return (
                <motion.div
                  key={attraction.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onMouseEnter={() => setHoveredId(attraction.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative"
                >
                  <div
                    className="relative bg-card border border-border rounded-sm overflow-hidden transition-all duration-500 h-full"
                    style={{
                      boxShadow: isHovered
                        ? `0 0 30px ${attraction.color}40, inset 0 0 30px ${attraction.color}10`
                        : "none",
                      borderColor: isHovered ? attraction.color : undefined,
                    }}
                  >
                    {/* Top accent line */}
                    <div
                      className="absolute top-0 left-0 right-0 h-[2px] transition-all duration-500"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${attraction.color}, transparent)`,
                        opacity: isHovered ? 1 : 0.5,
                      }}
                    />

                    {/* Content */}
                    <div className="relative z-10 p-6 flex flex-col h-full">
                      {/* Area badge */}
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className="text-xs font-mono px-2 py-1 rounded-sm"
                          style={{
                            backgroundColor: `${attraction.color}20`,
                            color: attraction.color,
                          }}
                        >
                          <MapPin className="w-3 h-3 inline mr-1" />
                          {attraction.area}
                        </span>
                      </div>

                      {/* Icon and name */}
                      <div className="mb-4">
                        <div
                          className="w-14 h-14 rounded-sm flex items-center justify-center mb-3 transition-all duration-300"
                          style={{
                            background: `${attraction.color}20`,
                            border: `1px solid ${attraction.color}40`,
                          }}
                        >
                          <Icon
                            className="w-7 h-7 transition-all duration-300"
                            style={{ color: attraction.color }}
                          />
                        </div>
                        <span className="text-xs font-mono text-muted-foreground tracking-wider">
                          {attraction.nameEn}
                        </span>
                        <h3
                          className="text-xl font-bold mt-1 transition-all duration-300"
                          style={{ color: isHovered ? attraction.color : "inherit" }}
                        >
                          {attraction.name}
                        </h3>
                      </div>

                      <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-4">
                        {attraction.description}
                      </p>

                      {/* Stats */}
                      <div className="space-y-2 border-t border-border pt-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="flex items-center gap-2 text-muted-foreground">
                            <Zap className="w-4 h-4" style={{ color: attraction.color }} />
                            速度
                          </span>
                          <span className="font-mono" style={{ color: attraction.color }}>
                            {attraction.stats.speed}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="flex items-center gap-2 text-muted-foreground">
                            <Star className="w-4 h-4" style={{ color: attraction.color }} />
                            絶叫度
                          </span>
                          <span className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-3 h-3"
                                style={{
                                  color: i < attraction.stats.thrill ? attraction.color : "#333",
                                  fill: i < attraction.stats.thrill ? attraction.color : "transparent",
                                }}
                              />
                            ))}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="flex items-center gap-2 text-muted-foreground">
                            <Timer className="w-4 h-4" style={{ color: attraction.color }} />
                            待ち時間
                          </span>
                          <span className="font-mono" style={{ color: attraction.color }}>
                            {attraction.stats.waitTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Corner decorations */}
                    <div
                      className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 transition-all duration-300"
                      style={{ borderColor: isHovered ? attraction.color : "transparent" }}
                    />
                    <div
                      className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 transition-all duration-300"
                      style={{ borderColor: isHovered ? attraction.color : "transparent" }}
                    />
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
