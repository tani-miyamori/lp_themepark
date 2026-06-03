"use client"

import { motion } from "framer-motion"
import { ChevronRight, Map } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated cyber grid background */}
      <div className="absolute inset-0 cyber-grid animate-grid-flow opacity-30" />
      
      {/* Scan line effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-full h-[2px] bg-[#00F0FF]/20 animate-[scan-line_4s_linear_infinite]" />
      </div>
      
      {/* Gradient overlays */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#FF007F]/10 via-transparent to-[#00F0FF]/10" />
      <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-[#FF007F]/20 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-[#00F0FF]/20 rounded-full blur-[150px]" />
      
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Logo / Park Name */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="text-[#00F0FF] font-mono text-sm tracking-[0.5em] uppercase">
            Welcome to
          </span>
        </motion.div>

        {/* Main glitch title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-6"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            <GlitchText text="NEO-TOKYO PARK" />
          </h1>
        </motion.div>

        {/* Catchphrase with glitch effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <p className="text-2xl md:text-4xl lg:text-5xl font-bold text-[#FF007F] neon-pink-glow">
            <GlitchText text="加速する、夜を支配せよ。" />
          </p>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          最先端のテクノロジーと絶叫が融合する、
          <br className="hidden md:block" />
          サイバー・ハイテクテーマパーク
          <span className="text-[#00F0FF]">『NEO-TOKYO PARK』</span>。
          <br />
          今までにない没入体験がここに。
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/tickets" className="group relative px-8 py-4 bg-[#FF007F] text-white font-bold text-lg rounded-sm overflow-hidden transition-all duration-300 hover:scale-105 neon-box-pink">
            <span className="relative z-10 flex items-center gap-2">
              チケットを購入する
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF007F] to-[#FF00FF] opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>

          <Link href="/map" className="group relative px-8 py-4 border-2 border-[#00F0FF] text-[#00F0FF] font-bold text-lg rounded-sm overflow-hidden transition-all duration-300 hover:scale-105 hover:neon-box-blue">
            <span className="relative z-10 flex items-center gap-2">
              <Map className="w-5 h-5" />
              パークマップを見る
            </span>
            <div className="absolute inset-0 bg-[#00F0FF]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs font-mono tracking-wider">SCROLL</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-[2px] h-8 bg-gradient-to-b from-[#00F0FF] to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function GlitchText({ text }: { text: string }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{text}</span>
      <span 
        className="absolute top-0 left-0 text-[#00F0FF] animate-glitch opacity-70"
        style={{ clipPath: 'inset(0 0 0 0)' }}
        aria-hidden="true"
      >
        {text}
      </span>
      <span 
        className="absolute top-0 left-0 text-[#FF007F] animate-glitch-2 opacity-70"
        style={{ clipPath: 'inset(0 0 0 0)' }}
        aria-hidden="true"
      >
        {text}
      </span>
    </span>
  )
}
