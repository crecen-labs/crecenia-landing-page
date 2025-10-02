"use client"

import { motion, AnimatePresence } from "framer-motion"
import { User, Send } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useState, useEffect } from "react"
import Image from "next/image"

export function ChatbotDemo() {
  const [visibleMessages, setVisibleMessages] = useState<number>(0)
  const [isTyping, setIsTyping] = useState(false)

  const messages = [
    { type: "user", text: "¿Cuánto tardan en implementar un chatbot?" },
    { type: "bot", text: "Normalmente entre 1 y 2 semanas, dependiendo de la complejidad." },
    { type: "user", text: "¿Necesito saber de tecnología para usarlo?" },
    { type: "bot", text: "No, nosotros configuramos todo. Tú solo usas el sistema." },
    { type: "user", text: "¿Qué sectores pueden beneficiarse?" },
    { type: "bot", text: "Restauración, inmobiliarias, comercio local, turismo y más." },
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
    <section id="chatbot-demo" className="py-24 bg-white">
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
            <div className="w-full max-w-3xl px-2 md:px-0">
              <Card className="bg-white/60 backdrop-blur-xl shadow-2xl rounded-3xl border border-brand-primary/20 overflow-hidden">
                <div className="bg-brand-primary px-6 py-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center p-1.5">
                    <Image
                      src="/images/crecenia-logo.png"
                      alt="CrecenIA"
                      width={32}
                      height={32}
                      className="w-full h-full object-contain"
                    />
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
                        {message.type === "bot" ? (
                          <motion.div
                            animate={{
                              boxShadow: [
                                "0 0 0px rgba(61, 43, 255, 0)",
                                "0 0 20px rgba(61, 43, 255, 0.6)",
                                "0 0 0px rgba(61, 43, 255, 0)",
                              ],
                            }}
                            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md bg-white p-1"
                          >
                            <Image
                              src="/images/crecenia-logo.png"
                              alt="CrecenIA"
                              width={24}
                              height={24}
                              className="w-full h-full object-contain"
                            />
                          </motion.div>
                        ) : (
                          <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md bg-brand-primary/10 border-2 border-brand-primary">
                            <User className="w-4 h-4 text-brand-primary" />
                          </div>
                        )}

                        <div
                          className={`max-w-[75%] px-4 py-2.5 rounded-2xl font-inter text-sm shadow-sm transition-all hover:shadow-md ${
                            message.type === "bot"
                              ? "bg-[#3d2bff] text-white rounded-tl-none"
                              : "bg-white text-brand-primary border-2 border-brand-primary rounded-tr-none"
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
                        <motion.div
                          animate={{
                            boxShadow: [
                              "0 0 0px rgba(61, 43, 255, 0)",
                              "0 0 20px rgba(61, 43, 255, 0.6)",
                              "0 0 0px rgba(61, 43, 255, 0)",
                            ],
                          }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md bg-white p-1"
                        >
                          <Image
                            src="/images/crecenia-logo.png"
                            alt="CrecenIA"
                            width={24}
                            height={24}
                            className="w-full h-full object-contain"
                          />
                        </motion.div>
                        <div className="bg-[#3d2bff]/10 px-4 py-2.5 rounded-2xl rounded-tl-none">
                          <div className="flex gap-1">
                            <motion.div
                              className="w-2 h-2 bg-[#3d2bff] rounded-full"
                              animate={{ scale: [1, 1.3, 1] }}
                              transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0 }}
                            />
                            <motion.div
                              className="w-2 h-2 bg-[#3d2bff] rounded-full"
                              animate={{ scale: [1, 1.3, 1] }}
                              transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0.2 }}
                            />
                            <motion.div
                              className="w-2 h-2 bg-[#3d2bff] rounded-full"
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
                      className="text-center py-4 px-2"
                    >
                      <p className="font-inter text-sm text-brand-primary/70 font-medium">
                        Demo de chatbot — próximamente disponible en WhatsApp, Instagram y tu web
                      </p>
                    </motion.div>
                  )}
                </div>

                <div className="border-t border-brand-primary/10 p-4 bg-white/40 backdrop-blur-sm">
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
