"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const problems = [
  {
    lines: [
      "Las organizaciones han caído en",
      "la trampa de la eficiencia",
      "despersonalizada."
    ],
  },
  {
    lines: [
      "Equipos técnicamente brillantes",
      "se fragmentan por falta de",
      "conexión humana real."
    ],
  },
];

export default function Problem() {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-playfair font-bold text-emova-primary mb-6">
            Problema
          </h2>
          <p className="text-xl md:text-2xl text-emova-grey/80 font-libre">
            El Costo Oculto de la Deshumanización Tecnológica
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto mb-16">
          {problems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex items-start gap-4"
            >
              <div className="flex-shrink-0 mt-1">
                <Image
                  src="/assets/Icono Estrella.svg"
                  alt="Icono"
                  width={24}
                  height={24}
                  className="w-6 h-6"
                />
              </div>
              <div className="text-lg md:text-xl text-emova-grey font-libre leading-relaxed">
                {item.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="w-full flex justify-center overflow-visible">
          <div 
            className="relative inline-block" 
            style={{ 
              transform: 'scale(clamp(0.6, 100vw / 1068, 1))',
              transformOrigin: 'top center'
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mb-8 flex justify-start relative"
            >
              <Image
                src="/assets/circulo linea1.svg"
                alt="Círculo línea 1"
                width={324.6}
                height={81.15}
                className="h-auto"
                style={{ height: '180px', width: 'auto' }}
              />
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1.5, ease: "backOut" }}
                className="absolute flex items-center justify-center"
                style={{ left: '-125px', top: '-160px', width: '450px', height: '450px', zIndex: 10 }}
              >
                <Image
                  src="/assets/señor pixelado.svg"
                  alt="Señor pixelado"
                  width={450}
                  height={450}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="flex justify-start"
            >
              <Image
                src="/assets/circulo linea2.svg"
                alt="Círculo línea 2"
                width={243.45}
                height={81.15}
                className="h-auto"
                style={{ height: '200px', width: 'auto' }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
