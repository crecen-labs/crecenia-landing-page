"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const packages = [
  {
    name: "Paquete Starter",
    originalPrice: "$2,999",
    discountedPrice: "$1,949",
    savings: "-35%",
  },
  {
    name: "Paquete Growth",
    originalPrice: "$5,999",
    discountedPrice: "$3,599",
    savings: "-40%",
  },
  {
    name: "Paquete Enterprise",
    originalPrice: "$9,999",
    discountedPrice: "$5,499",
    savings: "-45%",
  },
]

export function PackagesTeaserSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3d2bff] via-[#8b7fff] to-[#fefefe]" />

      <div className="container relative z-10 mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Ahorra más combinando servicios.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-inter text-lg md:text-xl text-white/90 max-w-3xl mx-auto"
          >
            Nuestros paquetes te permiten acceder a varios servicios con descuentos exclusivos.
          </motion.p>
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-white rounded-2xl p-6 shadow-xl border border-gray-200"
            >
              {/* Savings Badge */}
              <Badge className="absolute -top-3 -right-3 bg-[#3d2bff] text-white text-sm font-bold px-3 py-1 shadow-lg">
                {pkg.savings}
              </Badge>

              {/* Package Name */}
              <h3 className="font-orbitron text-xl font-bold text-gray-900 mb-6">{pkg.name}</h3>

              {/* Pricing */}
              <div className="space-y-2">
                <p className="text-gray-500 line-through text-lg">{pkg.originalPrice}</p>
                <p className="text-[#3d2bff] text-3xl font-bold">{pkg.discountedPrice}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link href="/paquetes">
            <Button
              size="lg"
              className="bg-[#3d2bff] hover:bg-[#3d2bff]/90 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-[0_0_30px_rgba(61,43,255,0.5)] transition-all duration-300 hover:scale-105"
            >
              Ver Paquetes y Precios
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
