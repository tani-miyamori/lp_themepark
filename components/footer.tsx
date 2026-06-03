"use client"

import { motion } from "framer-motion"
import { MapPin, Mail, Phone, Send, Twitter, Instagram, Youtube } from "lucide-react"
import { useState } from "react"

const footerLinks = [
  { label: "アクセス", href: "#" },
  { label: "お問い合わせ", href: "#" },
  { label: "プライバシーポリシー", href: "#" },
  { label: "利用規約", href: "#" },
  { label: "採用情報", href: "#" },
]

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <footer className="relative bg-card border-t border-border overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 cyber-grid opacity-5" />

      {/* Top gradient line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#FF007F] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 py-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Brand section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <h3 className="text-2xl font-bold mb-2">
              <span className="text-[#FF007F]">NEO-TOKYO</span>{" "}
              <span className="text-[#00F0FF]">PARK</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-md">
              最先端のテクノロジーと絶叫が融合する、
              サイバー・ハイテクテーマパーク。
              未来の体験がここに。
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-[#00F0FF]" />
                <span>東京都港区サイバーシティ 1-2-3</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-[#00F0FF]" />
                <span>03-XXXX-XXXX</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-[#00F0FF]" />
                <span>info@neo-tokyo-park.jp</span>
              </div>
            </div>
          </motion.div>

          {/* Links section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-bold mb-4 text-sm tracking-wider">リンク</h4>
            <ul className="space-y-3">
              {footerLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-[#00F0FF] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-bold mb-4 text-sm tracking-wider">ニュースレター</h4>
            <p className="text-sm text-muted-foreground mb-4">
              最新情報やお得な情報をお届けします
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="メールアドレスを入力"
                className="w-full bg-muted/30 border border-border rounded-sm px-4 py-3 pr-12 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-[#00F0FF] transition-colors"
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#00F0FF] hover:text-[#FF007F] transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {isSubscribed && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-[#39FF14] mt-2"
              >
                登録完了しました！
              </motion.p>
            )}

            {/* Social links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 border border-border rounded-sm flex items-center justify-center text-muted-foreground hover:text-[#00F0FF] hover:border-[#00F0FF] transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-xs text-muted-foreground font-mono">
            © 2026 NEO-TOKYO PARK. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
            <span className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse" />
            <span>SYSTEM STATUS: <span className="text-[#39FF14]">ONLINE</span></span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
