"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-dvh flex items-center justify-center overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#C8A87C]/[0.04] rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-[#C8A87C]/[0.03] rounded-full blur-[100px]" />

      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[#C8A87C] text-sm tracking-[0.35em] uppercase mb-8"
        >
          Creative Designer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="font-[family-name:var(--font-playfair-display)] text-7xl sm:text-8xl md:text-9xl tracking-tight text-[#F5F0EB] mb-8"
        >
          Dasha
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-[#8A8580] text-lg md:text-xl max-w-lg mx-auto leading-relaxed"
        >
          Создаю визуальные решения,
          <br className="hidden sm:block" /> которые говорят за себя
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[#8A8580] text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-[#C8A87C]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
