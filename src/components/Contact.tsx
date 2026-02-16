"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const socials = [
  { name: "Instagram", href: "#" },
  { name: "Behance", href: "#" },
  { name: "Telegram", href: "#" },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — info */}
          <div>
            <AnimatedSection>
              <p className="text-[#FFD400] text-sm tracking-[0.3em] uppercase mb-4">
                Контакты
              </p>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-4xl md:text-5xl lg:text-6xl text-[#F5F0EB] mb-8 leading-[1.1]">
                Давайте создадим
                <br />
                что-то вместе
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <p className="text-[#8A8580] text-lg mb-12 leading-relaxed max-w-md">
                Открыта для интересных проектов и коллабораций. Напишите мне, и мы
                обсудим вашу идею.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <a
                href="mailto:hello@dasha.design"
                className="inline-block font-[family-name:var(--font-playfair-display)] text-[#F5F0EB] text-2xl md:text-3xl hover:text-[#FF0059] transition-colors duration-300"
              >
                hello@dasha.design
              </a>

              <div className="flex gap-6 mt-8">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="text-[#8A8580] hover:text-[#FF0059] transition-colors duration-300 text-sm tracking-[0.1em]"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right — form */}
          <AnimatedSection delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <input
                  type="text"
                  placeholder="Ваше имя"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-[#252525] py-4 text-[#F5F0EB] placeholder:text-[#8A8580]/40 focus:border-[#FFD400] focus:outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-[#252525] py-4 text-[#F5F0EB] placeholder:text-[#8A8580]/40 focus:border-[#FFD400] focus:outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <textarea
                  placeholder="Расскажите о вашем проекте"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-[#252525] py-4 text-[#F5F0EB] placeholder:text-[#8A8580]/40 focus:border-[#FFD400] focus:outline-none transition-colors duration-300 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-2 px-10 py-4 border border-[#FF0059] text-[#FF0059] hover:bg-[#FF0059] hover:text-[#F5F0EB] transition-all duration-300 tracking-[0.2em] uppercase text-sm font-medium"
              >
                {submitted ? "Отправлено!" : "Отправить"}
              </motion.button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
