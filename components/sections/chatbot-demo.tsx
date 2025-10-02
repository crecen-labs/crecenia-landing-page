"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Bot, User, Send } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useState, useEffect } from "react"

export function ChatbotDemo() {
  const [visibleMessages, setVisibleMessages] = useState<number>(0)
  const [isTyping, setIsTyping] = useState(false)

  const messages = [
    { type: "bot", text: "¡Hola! Soy tu asistente de CrecenIA. ¿En qué puedo ayudarte?" },
    { type: "user", text: "Quiero reservar mesa para mañana." },
    { type: "bot", text: "Perfecto, ¿para cuántas personas?" },
    { type: "user", text: "4 personas." },
    { type: "bot", text: "Reserva confirmada en tu restaurante para mañana a las 20:00h." },
  ]

  useEffect(() => {
    if (visibleMessages < messages.length) {
      setIsTyping(true)
      const typingTimer = setTimeout(() => {
        setIsTyping(false)
        setVisibleMessages((prev) => prev + 1)
      }, 1500)

      return () => clearTimeout(typingTimer)
    }
  }, [visibleMessages, messages.length])

  return (
    <section id="chatbot-demo" className="py-24 bg-gradient-to-b from-white to-brand-light/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-4">
              Demostración Interactiva
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-4" />
            <p className="font-inter text-lg text-brand-primary/70 leading-relaxed max-w-3xl mx-auto">
              Así funcionará tu asistente inteligente automatizando conversaciones en tiempo real
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-[1000px]">
              <Card className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl border border-brand-primary/10 overflow-hidden">
                <div className="bg-brand-primary px-6 py-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-roboto-mono text-white font-semibold text-base">Asistente CrecenIA</h3>
                    <p className="text-white/70 text-xs">En línea</p>
                  </div>
                </div>

                <div className="p-6 space-y-3 min-h-[450px] max-h-[500px] overflow-y-auto">
                  <AnimatePresence>
                    {messages.slice(0, visibleMessages).map((message, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className={`flex gap-3 ${message.type === "user" ? "flex-row-reverse" : ""}`}
                      >
                        <div
                          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md ${
                            message.type === "bot" ? "bg-brand-primary" : "bg-[#00d4ff]"
                          }`}
                        >
                          {message.type === "bot" ? (
                            <Bot className="w-4 h-4 text-white" />
                          ) : (
                            <User className="w-4 h-4 text-white" />
                          )}
                        </div>
                        <div
                          className={`max-w-[75%] px-4 py-2.5 rounded-2xl font-inter text-sm shadow-sm ${
                            message.type === "bot"
                              ? "bg-brand-primary/10 text-brand-primary rounded-tl-none"
                              : "bg-[#00d4ff] text-white rounded-tr-none"
                          }`}
                        >
                          {message.text}
                        </div>
                      </motion.div>
                    ))}

                    {isTyping && visibleMessages < messages.length && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex gap-3"
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md bg-brand-primary">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="bg-brand-primary/10 px-4 py-2.5 rounded-2xl rounded-tl-none">
                          <div className="flex gap-1">
                            <motion.div
                              className="w-2 h-2 bg-brand-primary rounded-full"
                              animate={{ scale: [1, 1.3, 1] }}
                              transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0 }}
                            />
                            <motion.div
                              className="w-2 h-2 bg-brand-primary rounded-full"
                              animate={{ scale: [1, 1.3, 1] }}
                              transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0.2 }}
                            />
                            <motion.div
                              className="w-2 h-2 bg-brand-primary rounded-full"
                              animate={{ scale: [1, 1.3, 1] }}
                              transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0.4 }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {visibleMessages >= messages.length && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                      className="text-center py-4"
                    >
                      <p className="font-inter text-sm text-brand-primary/60 italic">
                        Esta es una demostración interactiva — Próximamente disponible en WhatsApp, Instagram y tu web.
                      </p>
                    </motion.div>
                  )}
                </div>

                <div className="border-t border-brand-primary/10 p-4 bg-brand-light/30">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      disabled
                      placeholder="Escribe un mensaje (demo no funcional)"
                      className="flex-1 px-4 py-2.5 rounded-full bg-white border border-brand-primary/20 text-brand-primary/50 font-inter text-sm placeholder:text-brand-primary/40 cursor-not-allowed"
                    />
                    <button
                      disabled
                      className="w-10 h-10 rounded-full bg-brand-primary/30 flex items-center justify-center cursor-not-allowed"
                    >
                      <Send className="w-4 h-4 text-brand-primary/50" />
                    </button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
