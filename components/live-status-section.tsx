"use client"

import { motion } from "framer-motion"
import { Activity, Clock, Users, AlertCircle, Play } from "lucide-react"
import { useEffect, useState } from "react"

const attractionStatus = [
  { name: "サイバー・コースター", status: "運行中", waitTime: 20, color: "#39FF14" },
  { name: "VRネオン・バトル", status: "運行中", waitTime: 35, color: "#39FF14" },
  { name: "メテオ・ドロップ", status: "運行中", waitTime: 15, color: "#39FF14" },
  { name: "ホログラム・メイズ", status: "点検中", waitTime: 0, color: "#FF007F" },
  { name: "サイバーパンク・シアター", status: "運行中", waitTime: 10, color: "#39FF14" },
]

const showSchedule = [
  { name: "サイバー・パレード", time: "15:00", status: "次回" },
  { name: "ネオンライト・ショー", time: "18:00", status: "予定" },
  { name: "ホログラム花火", time: "21:00", status: "予定" },
]

export function LiveStatusSection() {
  const [countdown, setCountdown] = useState({ hours: 0, minutes: 15, seconds: 32 })

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { hours, minutes, seconds } = prev
        seconds--
        if (seconds < 0) {
          seconds = 59
          minutes--
          if (minutes < 0) {
            minutes = 59
            hours--
            if (hours < 0) {
              return { hours: 0, minutes: 15, seconds: 32 }
            }
          }
        }
        return { hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatNumber = (num: number) => num.toString().padStart(2, '0')

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-card/50">
      {/* Background grid */}
      <div className="absolute inset-0 cyber-grid opacity-5" />
      
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00F0FF] font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
            LIVE STATUS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            ライブ<span className="text-[#00F0FF]">パークステータス</span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-[#00F0FF] to-[#FF007F] mx-auto" />
        </motion.div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main countdown panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 relative"
          >
            <div className="bg-background border border-border rounded-sm p-6 neon-box-blue">
              {/* Panel header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="w-10 h-10 bg-[#00F0FF]/20 rounded-sm flex items-center justify-center">
                  <Play className="w-5 h-5 text-[#00F0FF]" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">次回サイバー・パレード開始まで</h3>
                  <span className="text-xs font-mono text-muted-foreground">NEXT CYBER PARADE</span>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse" />
                  <span className="text-xs font-mono text-[#39FF14]">LIVE</span>
                </div>
              </div>

              {/* Countdown display */}
              <div className="flex justify-center items-center gap-4 py-8">
                <CountdownUnit value={formatNumber(countdown.hours)} label="時間" />
                <span className="text-4xl font-bold text-[#00F0FF] animate-pulse">:</span>
                <CountdownUnit value={formatNumber(countdown.minutes)} label="分" />
                <span className="text-4xl font-bold text-[#00F0FF] animate-pulse">:</span>
                <CountdownUnit value={formatNumber(countdown.seconds)} label="秒" />
              </div>

              {/* Show schedule */}
              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="text-sm font-mono text-muted-foreground mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  本日のショースケジュール
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {showSchedule.map((show, index) => (
                    <div 
                      key={index}
                      className="bg-muted/30 rounded-sm p-3 border border-border hover:border-[#00F0FF]/50 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-mono text-[#00F0FF]">{show.time}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-sm ${
                          show.status === "次回" 
                            ? "bg-[#FF007F]/20 text-[#FF007F]" 
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {show.status}
                        </span>
                      </div>
                      <p className="text-sm font-medium">{show.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Wait times panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-background border border-border rounded-sm p-6 h-full">
              {/* Panel header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="w-10 h-10 bg-[#FF007F]/20 rounded-sm flex items-center justify-center">
                  <Activity className="w-5 h-5 text-[#FF007F]" />
                </div>
                <div>
                  <h3 className="font-bold">待ち時間</h3>
                  <span className="text-xs font-mono text-muted-foreground">WAIT TIMES</span>
                </div>
              </div>

              {/* Status list */}
              <div className="space-y-3">
                {attractionStatus.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 bg-muted/20 rounded-sm border border-transparent hover:border-border transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span 
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.status === "運行中" ? (
                        <>
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <span className="font-mono text-sm" style={{ color: item.color }}>
                            {item.waitTime}分
                          </span>
                        </>
                      ) : (
                        <span className="flex items-center gap-1 text-xs text-[#FF007F]">
                          <AlertCircle className="w-3 h-3" />
                          {item.status}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-border text-center">
                <span className="text-xs font-mono text-muted-foreground">
                  最終更新: <span className="text-[#00F0FF]">リアルタイム</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function CountdownUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="bg-muted/30 border border-[#00F0FF]/30 rounded-sm px-6 py-4 min-w-[100px]">
        <span className="text-5xl md:text-6xl font-bold font-mono text-[#00F0FF] neon-blue-glow">
          {value}
        </span>
      </div>
      <span className="text-xs font-mono text-muted-foreground mt-2 block">{label}</span>
    </div>
  )
}
