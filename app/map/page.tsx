"use client"

import { motion } from "framer-motion"
import { MapPin, Zap, Info, Utensils, Ticket, ShoppingBag, Heart, ArrowLeft } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { allAttractions } from "@/components/attractions-section"

const mapAreas = [
  {
    id: "neon-city",
    name: "ネオン・シティ",
    nameEn: "NEON CITY",
    color: "#FF007F",
    position: { x: 15, y: 25 },
    size: { width: 30, height: 35 },
    description: "煌めくネオンの街。スリル満点のライドが集結",
  },
  {
    id: "digital-arena",
    name: "デジタル・アリーナ",
    nameEn: "DIGITAL ARENA",
    color: "#00F0FF",
    position: { x: 55, y: 20 },
    size: { width: 35, height: 30 },
    description: "VR・ARを駆使したインタラクティブ体験エリア",
  },
  {
    id: "space-zone",
    name: "スペース・ゾーン",
    nameEn: "SPACE ZONE",
    color: "#39FF14",
    position: { x: 35, y: 60 },
    size: { width: 40, height: 35 },
    description: "宇宙をテーマにした絶叫マシンが勢揃い",
  },
]

const facilities = [
  { icon: Utensils, label: "フードコート", count: 5 },
  { icon: ShoppingBag, label: "ショップ", count: 8 },
  { icon: Heart, label: "救護室", count: 2 },
  { icon: Info, label: "インフォメーション", count: 3 },
]

export default function MapPage() {
  const [selectedArea, setSelectedArea] = useState<string | null>(null)
  const [hoveredArea, setHoveredArea] = useState<string | null>(null)

  const selectedAreaData = mapAreas.find(a => a.id === selectedArea)
  const areaAttractions = selectedArea
    ? allAttractions.filter(a => a.area === selectedAreaData?.name)
    : []

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 cyber-grid opacity-10" />
        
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
              PARK MAP
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              パーク<span className="text-[#FF007F]">マップ</span>
            </h1>
            <div className="w-24 h-[2px] bg-gradient-to-r from-[#FF007F] to-[#00F0FF] mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              3つのエリアをタップして、各アトラクションと施設をチェックしよう
            </p>
          </motion.div>

          {/* Map container */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Interactive map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="relative aspect-[4/3] bg-card border border-border rounded-sm overflow-hidden">
                {/* Map background grid */}
                <div className="absolute inset-0 cyber-grid opacity-20" />
                
                {/* Decorative circuit lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF007F" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                  {/* Connecting paths */}
                  <path
                    d="M 30 42 L 50 50 L 72 35"
                    stroke="url(#lineGradient1)"
                    strokeWidth="0.3"
                    fill="none"
                    strokeDasharray="2,2"
                  />
                  <path
                    d="M 30 42 L 55 77"
                    stroke="url(#lineGradient1)"
                    strokeWidth="0.3"
                    fill="none"
                    strokeDasharray="2,2"
                  />
                  <path
                    d="M 72 35 L 55 77"
                    stroke="url(#lineGradient1)"
                    strokeWidth="0.3"
                    fill="none"
                    strokeDasharray="2,2"
                  />
                </svg>

                {/* Area zones */}
                {mapAreas.map((area) => {
                  const isSelected = selectedArea === area.id
                  const isHovered = hoveredArea === area.id

                  return (
                    <motion.button
                      key={area.id}
                      onClick={() => setSelectedArea(isSelected ? null : area.id)}
                      onMouseEnter={() => setHoveredArea(area.id)}
                      onMouseLeave={() => setHoveredArea(null)}
                      className="absolute transition-all duration-300"
                      style={{
                        left: `${area.position.x}%`,
                        top: `${area.position.y}%`,
                        width: `${area.size.width}%`,
                        height: `${area.size.height}%`,
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div
                        className="w-full h-full rounded-sm border-2 transition-all duration-300 flex flex-col items-center justify-center p-4"
                        style={{
                          borderColor: isSelected || isHovered ? area.color : `${area.color}40`,
                          backgroundColor: isSelected ? `${area.color}30` : isHovered ? `${area.color}15` : `${area.color}08`,
                          boxShadow: isSelected || isHovered ? `0 0 30px ${area.color}40, inset 0 0 20px ${area.color}10` : "none",
                        }}
                      >
                        <MapPin
                          className="w-6 h-6 md:w-8 md:h-8 mb-2"
                          style={{ color: area.color }}
                        />
                        <span className="text-xs font-mono text-muted-foreground hidden md:block">
                          {area.nameEn}
                        </span>
                        <span
                          className="text-sm md:text-lg font-bold text-center"
                          style={{ color: isSelected || isHovered ? area.color : "inherit" }}
                        >
                          {area.name}
                        </span>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: area.color }}
                          >
                            <span className="text-xs font-bold text-background">
                              {allAttractions.filter(a => a.area === area.name).length}
                            </span>
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  )
                })}

                {/* Entrance marker */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border-2 border-[#39FF14] bg-[#39FF14]/20 flex items-center justify-center">
                    <span className="text-[#39FF14] text-xs font-bold">入口</span>
                  </div>
                  <div className="w-[2px] h-8 bg-gradient-to-b from-[#39FF14] to-transparent" />
                </div>

                {/* Corner decorations */}
                <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-[#00F0FF]/50" />
                <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-[#00F0FF]/50" />
                <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-[#FF007F]/50" />
                <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-[#FF007F]/50" />
              </div>

              {/* Facilities legend */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {facilities.map((facility, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-card border border-border rounded-sm"
                  >
                    <facility.icon className="w-5 h-5 text-[#00F0FF]" />
                    <div>
                      <p className="text-sm font-medium">{facility.label}</p>
                      <p className="text-xs text-muted-foreground">{facility.count}箇所</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Area details panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24 bg-card border border-border rounded-sm overflow-hidden">
                {selectedAreaData ? (
                  <>
                    {/* Area header */}
                    <div
                      className="p-6 border-b border-border"
                      style={{
                        background: `linear-gradient(135deg, ${selectedAreaData.color}20, transparent)`,
                      }}
                    >
                      <span className="text-xs font-mono text-muted-foreground">
                        {selectedAreaData.nameEn}
                      </span>
                      <h2
                        className="text-2xl font-bold mt-1"
                        style={{ color: selectedAreaData.color }}
                      >
                        {selectedAreaData.name}
                      </h2>
                      <p className="text-sm text-muted-foreground mt-2">
                        {selectedAreaData.description}
                      </p>
                    </div>

                    {/* Attractions list */}
                    <div className="p-4 max-h-[400px] overflow-y-auto">
                      <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
                        <Zap className="w-4 h-4" style={{ color: selectedAreaData.color }} />
                        このエリアのアトラクション ({areaAttractions.length})
                      </h3>
                      <div className="space-y-3">
                        {areaAttractions.map((attraction) => (
                          <div
                            key={attraction.id}
                            className="p-3 bg-muted/30 border border-border rounded-sm hover:border-[#00F0FF]/50 transition-colors"
                          >
                            <p className="font-medium text-sm">{attraction.name}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {attraction.description}
                            </p>
                            <div className="flex items-center gap-3 mt-2 text-xs">
                              <span style={{ color: selectedAreaData.color }}>
                                待ち: {attraction.stats.waitTime}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="p-8 text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                    <h3 className="text-lg font-bold mb-2">エリアを選択</h3>
                    <p className="text-sm text-muted-foreground">
                      マップ上のエリアをタップすると、
                      <br />
                      詳細情報が表示されます
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Map legend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-wrap justify-center gap-6"
          >
            {mapAreas.map((area) => (
              <div key={area.id} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-sm"
                  style={{ backgroundColor: area.color }}
                />
                <span className="text-sm text-muted-foreground">{area.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
