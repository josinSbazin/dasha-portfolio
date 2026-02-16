"use client";

import AnimatedSection from "./AnimatedSection";

const skills = [
  "Брендинг",
  "Веб-дизайн",
  "UI/UX",
  "Айдентика",
  "Арт-дирекшн",
  "Типографика",
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual placeholder */}
          <AnimatedSection>
            <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-[#1A1520] via-[#130F18] to-[#0F0D12] relative overflow-hidden">
              <div className="absolute inset-0 bg-[#C8A87C]/[0.03]" />
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#C8A87C]/[0.06] to-transparent" />
              {/* Decorative line */}
              <div className="absolute top-8 left-8 right-8 bottom-8 border border-[#C8A87C]/10 rounded-lg" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-[family-name:var(--font-playfair-display)] text-[#C8A87C]/20 text-[120px] md:text-[160px] select-none">
                  D
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Text content */}
          <div>
            <AnimatedSection delay={0.1}>
              <p className="text-[#C8A87C] text-sm tracking-[0.3em] uppercase mb-4">
                Обо мне
              </p>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-4xl md:text-5xl text-[#F5F0EB] mb-8 leading-[1.15]">
                Дизайн — это
                <br />
                способ думать
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-[#8A8580] text-lg leading-relaxed mb-6">
                Привет! Я Даша — креативный дизайнер с фокусом на брендинг,
                веб-дизайн и визуальные коммуникации. Мой подход строится на
                внимании к деталям, чувстве эстетики и глубоком погружении в
                задачу.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <p className="text-[#8A8580] text-lg leading-relaxed mb-6">
                Я верю, что хороший дизайн — это не просто красивая картинка, а
                инструмент, который решает задачи и вызывает эмоции. Каждый
                проект для меня — это возможность создать что-то уникальное и
                значимое.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <p className="text-[#8A8580] text-lg leading-relaxed mb-10">
                За моими плечами — работа с брендами из сфер моды, beauty,
                архитектуры и lifestyle. Мне близок минимализм, чистая типографика
                и осмысленный подход к каждому элементу.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.5}>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 border border-[#252525] rounded-full text-sm text-[#8A8580] hover:text-[#C8A87C] hover:border-[#C8A87C]/40 transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
