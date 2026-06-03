"use client"

import { motion } from "framer-motion"
import { Zap, Gamepad2, Rocket, Clock, Star, Timer } from "lucide-react"
import { useState } from "react"

import Link from "next/link"

const attractions = [
  {
    id: 1,
    name: "サイバー・コースター",
    nameEn: "CYBER COASTER",
    icon: Zap,
    description: "光速で駆け抜ける、電脳空間のジェットコースター",
    stats: {
      speed: "130km/h",
      thrill: 5,
      waitTime: "20分",
    },
    color: "#FF007F",
    area: "ネオン・シティ",
  },
  {
    id: 2,
    name: "VRネオン・バトル",
    nameEn: "VR NEON BATTLE",
    icon: Gamepad2,
    description: "仮想現実で繰り広げられる、光のバトルアリーナ",
    stats: {
      speed: "体験型",
      thrill: 4,
      waitTime: "35分",
    },
    color: "#00F0FF",
    area: "デジタル・アリーナ",
  },
  {
    id: 3,
    name: "メテオ・ドロップ",
    nameEn: "METEOR DROP",
    icon: Rocket,
    description: "隕石落下を体感する、垂直自由落下アトラクション",
    stats: {
      speed: "120km/h",
      thrill: 5,
      waitTime: "15分",
    },
    color: "#39FF14",
    area: "スペース・ゾーン",
  },
]

export const allAttractions = [
  ...attractions,
  {
    id: 4,
    name: "ホログラム・メイズ",
    nameEn: "HOLOGRAM MAZE",
    icon: Zap,
    description: "光の迷宮を彷徨う、ホログラフィック体験",
    stats: {
      speed: "ウォーク型",
      thrill: 2,
      waitTime: "10分",
    },
    color: "#FF007F",
    area: "ネオン・シティ",
  },
  {
    id: 5,
    name: "クォンタム・スピン",
    nameEn: "QUANTUM SPIN",
    icon: Rocket,
    description: "量子の世界を体感する、360度回転アトラクション",
    stats: {
      speed: "80km/h",
      thrill: 4,
      waitTime: "25分",
    },
    color: "#00F0FF",
    area: "スペース・ゾーン",
  },
  {
    id: 6,
    name: "ナイトメア・シアター",
    nameEn: "NIGHTMARE THEATER",
    icon: Gamepad2,
    description: "4DXで体感する、サイバーホラー映画体験",
    stats: {
      speed: "シアター型",
      thrill: 3,
      waitTime: "15分",
    },
    color: "#FF007F",
    area: "デジタル・アリーナ",
  },
  {
    id: 7,
    name: "データ・ストリーム",
    nameEn: "DATA STREAM",
    icon: Zap,
    description: "データの流れに乗る、ウォーターコースター",
    stats: {
      speed: "70km/h",
      thrill: 3,
      waitTime: "30分",
    },
    color: "#00F0FF",
    area: "ネオン・シティ",
  },
  {
    id: 8,
    name: "ブラックホール・ライド",
    nameEn: "BLACK HOLE RIDE",
    icon: Rocket,
    description: "真っ暗闘の中を疾走する、暗黒コースター",
    stats: {
      speed: "100km/h",
      thrill: 5,
      waitTime: "45分",
    },
    color: "#39FF14",
    area: "スペース・ゾーン",
  },
  {
    id: 9,
    name: "AIロボット・ファクトリー",
    nameEn: "AI ROBOT FACTORY",
    icon: Gamepad2,
    description: "自分だけのロボットを組み立てるインタラクティブ体験",
    stats: {
      speed: "体験型",
      thrill: 1,
      waitTime: "20分",
    },
    color: "#00F0FF",
    area: "デジタル・アリーナ",
  },
]

export function AttractionsSection() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00F0FF] font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
            ATTRACTIONS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[#FF007F]">アトラクション</span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-[#FF007F] to-[#00F0FF] mx-auto" />
        </motion.div>

        {/* Attractions grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {attractions.map((attraction, index) => (
            <AttractionCard key={attraction.id} attraction={attraction} index={index} />
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            href="/attractions"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#00F0FF] text-[#00F0FF] font-bold rounded-sm hover:bg-[#00F0FF]/10 transition-all duration-300"
            style={{ boxShadow: "0 0 20px #00F0FF20" }}
          >
            すべてのアトラクションを見る
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function AttractionCard({ 
  attraction, 
  index 
}: { 
  attraction: typeof attractions[0]
  index: number 
}) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = attraction.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <div 
        className="relative h-[400px] bg-card border border-border rounded-sm overflow-hidden transition-all duration-500"
        style={{
          boxShadow: isHovered ? `0 0 30px ${attraction.color}40, inset 0 0 30px ${attraction.color}10` : 'none',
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
        <div className="relative z-10 p-6 h-full flex flex-col">
          {/* Icon and name */}
          <div className="mb-6">
            <div 
              className="w-16 h-16 rounded-sm flex items-center justify-center mb-4 transition-all duration-300"
              style={{ 
                background: `${attraction.color}20`,
                border: `1px solid ${attraction.color}40`,
              }}
            >
              <Icon 
                className="w-8 h-8 transition-all duration-300"
                style={{ color: attraction.color }}
              />
            </div>
            <span className="text-xs font-mono text-muted-foreground tracking-wider">
              {attraction.nameEn}
            </span>
            <h3 
              className="text-2xl font-bold mt-1 transition-all duration-300"
              style={{ color: isHovered ? attraction.color : 'inherit' }}
            >
              {attraction.name}
            </h3>
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
            {attraction.description}
          </p>

          {/* Stats - revealed on hover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            className="mt-6 space-y-3 border-t border-border pt-4"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-muted-foreground">
                <Zap className="w-4 h-4" style={{ color: attraction.color }} />
                最高速度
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
                    className="w-4 h-4"
                    style={{ 
                      color: i < attraction.stats.thrill ? attraction.color : '#333',
                      fill: i < attraction.stats.thrill ? attraction.color : 'transparent',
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
          </motion.div>
        </div>

        {/* Corner decorations */}
        <div 
          className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 transition-all duration-300"
          style={{ borderColor: isHovered ? attraction.color : 'transparent' }}
        />
        <div 
          className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 transition-all duration-300"
          style={{ borderColor: isHovered ? attraction.color : 'transparent' }}
        />
      </div>
    </motion.div>
  )
}
