"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

function NeuralNetworkBackground() {
  const [nodes, setNodes] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])

  useEffect(() => {
    // Generate random nodes across the screen
    const newNodes = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }))
    setNodes(newNodes)
  }, [])

  // Calculate connections between nearby nodes
  const getConnections = () => {
    const connections: Array<{ from: (typeof nodes)[0]; to: (typeof nodes)[0] }> = []
    nodes.forEach((node, i) => {
      nodes.slice(i + 1).forEach((otherNode) => {
        const distance = Math.sqrt(Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2))
        if (distance < 25) {
          connections.push({ from: node, to: otherNode })
        }
      })
    })
    return connections
  }

  const connections = getConnections()

  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg className="absolute inset-0 w-full h-full">
        {/* Animated connections between nodes */}
        {connections.map((connection, index) => (
          <motion.line
            key={`connection-${index}`}
            x1={`${connection.from.x}%`}
            y1={`${connection.from.y}%`}
            x2={`${connection.to.x}%`}
            y2={`${connection.to.y}%`}
            stroke="url(#lineGradient)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}

        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgb(61, 43, 255)" stopOpacity="0.8" />
            <stop offset="50%" stopColor="rgb(107, 122, 255)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="rgb(61, 43, 255)" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>

      {/* Animated nodes */}
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className="absolute"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 2 + Math.random(),
            repeat: Number.POSITIVE_INFINITY,
            delay: node.delay,
            ease: "easeInOut",
          }}
        >
          <div
            className="w-3 h-3 rounded-full bg-brand-primary shadow-[0_0_20px_rgba(61,43,255,0.8)]"
            style={{
              boxShadow: "0 0 20px rgba(61, 43, 255, 0.8), 0 0 40px rgba(61, 43, 255, 0.4)",
            }}
          />

          {/* Pulsing ring around node */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-brand-primary"
            animate={{
              scale: [1, 2.5, 1],
              opacity: [0.8, 0, 0.8],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: node.delay,
            }}
          />
        </motion.div>
      ))}
    </div>
  )
}

export function HeroSection() {
  const scrollToCTA = () => {
    const ctaSection = document.getElementById("cta-section")
    ctaSection?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToChatbot = () => {
    const chatbotSection = document.getElementById("chatbot-demo")
    chatbotSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, #3d2bff, #7c6bff, #fefefe)" }}
      />

      <NeuralNetworkBackground />

      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl space-y-8 text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-orbitron text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight"
            >
              Lidera el futuro
              <br />
              <span className="text-white">con IA.</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-orbitron text-2xl md:text-3xl lg:text-4xl font-bold text-white/90 leading-tight"
            >
              Automatiza hoy, crece mañana.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-inter text-lg md:text-xl text-white/80 leading-relaxed"
            >
              Somos la agencia que convierte la inteligencia artificial en resultados reales para tu negocio.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              {/* Primary CTA */}
              <Button
                onClick={scrollToCTA}
                size="lg"
                className="bg-white hover:bg-white/90 text-brand-primary font-inter font-semibold text-lg px-8 py-6 rounded-full shadow-2xl hover:shadow-[0_0_30px_rgba(61,43,255,0.6)] hover:scale-105 transition-all duration-300 group"
              >
                Solicita tu demo
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                onClick={scrollToChatbot}
                size="lg"
                variant="outline"
                className="bg-transparent border-2 border-white hover:bg-white/10 text-white font-inter font-medium text-lg px-8 py-6 rounded-full backdrop-blur-sm hover:shadow-[0_0_20px_rgba(61,43,255,0.4)] hover:scale-105 transition-all duration-300 group"
              >
                Descubre cómo funciona
                <Sparkles className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
