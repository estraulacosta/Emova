"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TypewriterText = ({ parts, delay = 0 }: { parts: { text: string; className?: string }[]; delay?: number }) => {
  const allLetters = parts.flatMap((part) =>
    Array.from(part.text).map((char) => ({ char, className: part.className }))
  );

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.09,
        delayChildren: delay,
        when: "beforeChildren"
      },
    },
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      width: "auto",
      display: "inline-block",
    },
    hidden: {
      opacity: 0,
      width: 0,
      display: "none",
    },
  };

  const newline: Variants = {
    visible: {
      opacity: 1,
      width: "100%",
      display: "block",
    },
    hidden: {
      opacity: 0,
      width: 0,
      display: "none",
    },
  };

  return (
    <span className="inline-block text-center">
      <motion.span
        variants={container}
        initial="hidden"
        animate="visible"
        className="inline-block whitespace-pre-wrap"
      >
        {allLetters.map((item, index) => (
          <motion.span
            variants={item.char === "\n" ? newline : child}
            key={index}
            className={`overflow-hidden align-bottom ${item.className || ""}`}
          >
            {item.char === "\n" ? "" : (item.char === " " ? "\u00A0" : item.char)}
          </motion.span>
        ))}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: "linear",
          }}
          className="inline-block w-[3px] h-[1em] bg-emova-primary ml-1 align-middle"
        />
      </motion.span>
    </span>
  );
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black py-20">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover opacity-60"
        >
          <source src="/assets/Video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60"></div>
      </div>

      <div className="container mx-auto px-4 md:px-12 lg:px-20 relative z-20">
        <div className="max-w-7xl mx-auto space-y-8 md:space-y-24">
          {/* Título Principal con escritura */}
          <div className="min-h-[180px] sm:min-h-[200px] md:min-h-[240px] flex items-center justify-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-playfair font-bold text-white leading-[1.4] md:leading-[1.3] text-center">
              <TypewriterText
                parts={[
                  { text: "En la era de la IA, " },
                  { text: "lo humano es ", className: "text-emova-primary" },
                  { text: "tu única\n" },
                  { text: "ventaja competitiva " },
                  { text: "irreemplazable", className: "text-emova-primary" },
                ]}
                delay={0.3}
              />
            </h1>
          </div>

          {/* Dos textos uno arriba del otro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 8.5, ease: "easeOut" }}
            className="space-y-4 md:space-y-6 mb-8 md:mb-16 max-w-4xl mx-auto"
          >
            {/* Texto 1 */}
            <div className="text-center">
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 font-libre leading-relaxed">
                Activamos la Inteligencia Emocional de tus equipos para que retengas talento y mejores tu clima laboral de forma medible y sostenible.
              </p>
            </div>

            {/* Texto 2 */}
            <div className="text-center">
              <p className="text-sm sm:text-base md:text-lg text-white/70 font-libre leading-relaxed">
                Mientras las empresas invierten millones en tecnología para "conectar" mejor, sus colaboradores están más desconectados que nunca.
              </p>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 9.5, ease: "easeOut" }}
            className="flex justify-center px-4"
          >
            <Link
              href="#diagnostico"
              className="group inline-flex items-center justify-center text-center gap-2 md:gap-3 px-5 md:px-8 py-3 md:py-4 text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-black transition-all duration-300 bg-emova-primary rounded-full hover:bg-emova-secondary hover:shadow-2xl hover:shadow-emova-primary/50 hover:-translate-y-1 max-w-full"
            >
              <span className="text-center leading-tight">Agenda tu Diagnóstico Neuroemocional Gratuito</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
