"use client";

import { motion } from "framer-motion";
import { Brain, Heart, Sparkles } from "lucide-react";

export default function Solution() {
  return (
    <section className="py-24 bg-emova-primary text-white overflow-hidden relative">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-8">
              Solución: <br />
              Activación Neuro-Emocional
            </h2>
            <p className="text-xl font-libre mb-8 leading-relaxed opacity-90">
              Somos la única Activadora de Inteligencia Emocional Organizacional. No capacitamos personas. Activamos transformación humana.
            </p>
            <p className="text-lg font-noto opacity-90">
              A diferencia de consultoras tradicionales que entregan contenidos genéricos, nosotros activamos transformaciones neuroemocionales reales mediante nuestro Modelo de Transformación Neuroemocional™.
            </p>
          </motion.div>

          <div className="grid gap-6">
            {[
              {
                icon: <Brain className="w-8 h-8" />,
                title: "Neurociencia Aplicada",
                desc: "Cambios cerebrales reales, no solo teóricos.",
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Conexión Humana",
                desc: "Restauramos el tejido social de tu organización.",
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: "Resultados Medibles",
                desc: "Impacto directo en productividad y retención.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2, type: "spring", bounce: 0.4 }}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.25)" }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl flex items-start gap-4 hover:bg-white/20 transition-colors cursor-default border border-white/10"
              >
                <div className="bg-white/20 p-3 rounded-lg">{item.icon}</div>
                <div>
                  <h3 className="text-xl font-playfair font-bold mb-2">{item.title}</h3>
                  <p className="font-noto opacity-80">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center bg-white/10 rounded-3xl p-10 backdrop-blur-md"
        >
          <h3 className="text-3xl font-playfair font-bold mb-4">Resultado:</h3>
          <p className="text-xl font-libre max-w-3xl mx-auto">
            Equipos que colaboran naturalmente, permanecen en la empresa y generan climas donde todos quieren trabajar.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
