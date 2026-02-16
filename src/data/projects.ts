export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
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
    id: "aura",
    title: "Aura",
    category: "Брендинг",
    description: "Визуальная идентичность для премиального бренда ароматов",
    details: {
      idea: "Передать ощущение утончённости и загадочности через минималистичный визуальный язык",
      task: "Разработка логотипа, типографики, цветовой палитры и носителей бренда",
      result: "Целостная система визуальной идентичности, подчёркивающая премиальное позиционирование",
    },
    gradient: "from-[#2D1B33] via-[#1F1528] to-[#1A1A2E]",
    aspectRatio: "portrait",
  },
  {
    id: "bloom",
    title: "Bloom",
    category: "Веб-дизайн",
    description: "Корпоративный сайт для флористической студии",
    details: {
      idea: "Создать цифровое пространство, которое передаёт живую красоту и хрупкость цветов",
      task: "Дизайн и прототипирование многостраничного сайта с каталогом и формой заказа",
      result: "Элегантный сайт с плавной навигацией и высокой конверсией",
    },
    gradient: "from-[#1B2D1B] via-[#162416] to-[#0D1F0D]",
    aspectRatio: "landscape",
  },
  {
    id: "cascade",
    title: "Cascade",
    category: "Айдентика",
    description: "Фирменный стиль для архитектурного бюро",
    details: {
      idea: "Отразить структурность и чистоту архитектурного мышления",
      task: "Логотип, деловая документация, digital-носители",
      result: "Строгий, но выразительный фирменный стиль с чёткой геометрией",
    },
    gradient: "from-[#1A1A2E] via-[#141830] to-[#16213E]",
    aspectRatio: "portrait",
  },
  {
    id: "drift",
    title: "Drift",
    category: "Фотография",
    description: "Серия fashion-фотографий для editorial публикации",
    details: {
      idea: "Исследование движения и текстуры ткани в статичном кадре",
      task: "Концепция съёмки, арт-дирекшн, постобработка",
      result: "Визуальная серия из 12 работ, опубликованная в профильном журнале",
    },
    gradient: "from-[#2D2B1B] via-[#252214] to-[#1F1E14]",
    aspectRatio: "landscape",
  },
  {
    id: "eclipse",
    title: "Eclipse",
    category: "Упаковка",
    description: "Дизайн упаковки для линейки органической косметики",
    details: {
      idea: "Минимализм и экологичность как визуальный манифест бренда",
      task: "Концепция, дизайн этикеток и упаковки, подготовка к печати",
      result: "Лаконичная упаковка с тактильными материалами, вызывающая доверие",
    },
    gradient: "from-[#1B2D2D] via-[#142424] to-[#0D1F1F]",
    aspectRatio: "square",
  },
  {
    id: "flux",
    title: "Flux",
    category: "UI/UX",
    description: "Мобильное приложение для медитации и mindfulness",
    details: {
      idea: "Интерфейс, который сам по себе создаёт ощущение покоя и сосредоточенности",
      task: "UX-исследование, wireframes, UI-дизайн, прототип в Figma",
      result: "Интуитивный интерфейс с уникальной визуальной эстетикой",
    },
    gradient: "from-[#1E1B2D] via-[#181430] to-[#14112E]",
    aspectRatio: "portrait",
  },
];
