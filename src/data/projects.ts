export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  details: {
    idea: string;
    task: string;
    result: string;
  };
  gradient: string;
  aspectRatio: "portrait" | "landscape" | "square";
}

export const projects: Project[] = [
  {
    id: "podcast",
    title: "For People, About People",
    category: "Брендинг",
    description: "Визуальная айдентика для серии подкастов о людях и их историях",
    image: "/projects/podcast.jpg",
    details: {
      idea: "Создать тёплый и человечный визуальный язык, который передаёт близость и искренность разговора",
      task: "Разработка айдентики серии подкастов — логотип, обложки, визуальная система",
      result: "Цельная визуальная система, объединяющая серию выпусков в узнаваемый бренд",
    },
    gradient: "from-[#2D1B33] via-[#1F1528] to-[#1A1A2E]",
    aspectRatio: "square",
  },
  {
    id: "young-ones",
    title: "YOUNG ONES",
    category: "Графический дизайн",
    description: "Концепт для Spotify brief в рамках конкурса Young Ones",
    image: "/projects/young-ones.jpg",
    details: {
      idea: "Переосмыслить визуальное присутствие бренда через свежий графический подход",
      task: "Разработка креативного концепта и визуальных материалов для Spotify brief",
      result: "Смелое графическое решение, сочетающее типографику и цвет",
    },
    gradient: "from-[#1B2D1B] via-[#162416] to-[#0D1F0D]",
    aspectRatio: "square",
  },
  {
    id: "touch",
    title: "Touch",
    category: "Айдентика",
    description: "Визуальная идентичность для приложения знакомств",
    image: "/projects/touch.jpg",
    details: {
      idea: "Передать ощущение близости, тактильности и эмоциональной связи через дизайн",
      task: "Разработка айдентики dating-приложения — логотип, UI-элементы, визуальный стиль",
      result: "Нежная и выразительная айдентика, которая выделяется среди конкурентов",
    },
    gradient: "from-[#1A1A2E] via-[#141830] to-[#16213E]",
    aspectRatio: "square",
  },
];
