import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { ProductType } from '../types/printai';

interface HomeProps {
  onStartCreate: (productType?: ProductType) => void;
}

const STEPS = [
  {
    num: 1,
    title: 'Опишите идею',
    desc: 'Укажите формат, палитру и расскажите текстом, что должно быть на макете.',
  },
  {
    num: 2,
    title: 'Выберите макет',
    desc: 'Нейросеть предложит три варианта. Текст, логотип и шрифты меняются вручную.',
  },
  {
    num: 3,
    title: 'Проверка печати',
    desc: 'Сервис переведет цвета в CMYK, добавит вылеты 3 мм и проверит разрешение.',
  },
  {
    num: 4,
    title: 'Тираж и отправка',
    desc: 'Выберите бумагу и количество копий — система посчитает цену и оформит заказ.',
  },
];

const PRODUCT_CARDS: {
  type: ProductType;
  title: string;
  spec: string;
  imageSrc: string;
}[] = [
  {
    type: 'flyer',
    title: 'Листовки',
    spec: 'A6, A5, A4',
    imageSrc: '/images/product-flyers.jpg',
  },
  {
    type: 'card',
    title: 'Визитки',
    spec: '90×50 мм',
    imageSrc: '/images/product-cards.jpg',
  },
  {
    type: 'booklet',
    title: 'Буклеты',
    spec: 'Сложение в 2-3 части',
    imageSrc: '/images/product-booklets.jpg',
  },
  {
    type: 'poster',
    title: 'Постеры',
    spec: 'A3, A2',
    imageSrc: '/images/product-posters.jpg',
  },
];

export const Home: React.FC<HomeProps> = ({ onStartCreate }) => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6FA] text-[#0F172A]">
      {/* Top Landing Header */}
      <header className="h-16 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto h-full px-6 flex items-center justify-between">
          <span className="text-[18px] font-semibold tracking-tight text-[#0F172A]">
            PrintAI
          </span>

          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => scrollToSection('products')}
              className="text-[14px] text-[#475569] hover:text-[#0F172A] transition-colors rounded-none"
            >
              Продукция
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="text-[14px] text-[#475569] hover:text-[#0F172A] transition-colors rounded-none"
            >
              Как это работает
            </button>
            <button
              type="button"
              onClick={() => onStartCreate('flyer')}
              className="h-9 px-4 border border-[#CBD5E1] bg-white hover:bg-[#0B1B3A] hover:text-white hover:border-[#0B1B3A] text-[13px] font-medium text-[#0F172A] rounded-none transition-colors"
            >
              → Войти
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-[1160px] mx-auto px-6 pt-14 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-[13px] font-semibold text-[#1D5BFF]">
              Макет за 5 минут
            </div>

            <h1 className="text-[36px] sm:text-[42px] font-bold tracking-tight text-[#0F172A] leading-[1.12]">
              Опишите задачу — получите готовый к печати макет
            </h1>

            <p className="text-[15px] text-[#475569] leading-relaxed max-w-[490px]">
              Нейросеть соберет дизайн, сервис проверит файл, посчитает тираж
              и сам передаст заказ в типографию
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onStartCreate('flyer')}
                className="h-11 px-6 bg-[#1D5BFF] text-white text-[14px] font-medium inline-flex items-center gap-2.5 rounded-none transition-transform duration-150 hover:scale-[1.05]"
              >
                Создать макет
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="text-[12px] text-[#64748B]">
              Первая генерация бесплатно • 100% готовность к печати
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {(
                [
                  { id: 'flyer', label: 'Листовки' },
                  { id: 'card', label: 'Визитки' },
                  { id: 'booklet', label: 'Буклеты' },
                  { id: 'poster', label: 'Постеры' },
                ] as { id: ProductType; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onStartCreate(item.id)}
                  className="px-3.5 py-1.5 bg-white border border-[#E2E8F0] hover:border-[#1D5BFF] text-[12px] font-medium text-[#334155] hover:text-[#1D5BFF] rounded-none transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Layered Print Showcase using actual source images */}
          <div className="lg:col-span-6 relative h-[340px] sm:h-[360px] flex items-center justify-center select-none">
            <div className="relative w-[480px] max-w-full h-full">
              {/* Barber flyer (back-left) */}
              <img
                src="/images/hero-barber.jpg"
                alt="Макет барбершопа «Бритва»"
                className="absolute left-[4%] top-[4%] w-[180px] sm:w-[195px] aspect-[2/3] object-cover shadow-[0_14px_30px_rgba(15,23,42,0.16)] z-10"
              />

              {/* Yoga flyer (center) */}
              <img
                src="/images/hero-yoga.jpg"
                alt="Макет студии йоги «Баланс»"
                className="absolute left-[31%] top-[8%] w-[185px] sm:w-[200px] aspect-[2/3] object-cover shadow-[0_18px_36px_rgba(15,23,42,0.18)] border border-[#E2E8F0] z-20"
              />

              {/* Coffee flyer (right) */}
              <img
                src="/images/hero-coffee.jpg"
                alt="Макет кофейни «Зерно»"
                className="absolute right-[2%] top-[16%] w-[180px] sm:w-[195px] aspect-[2/3] object-cover shadow-[0_20px_40px_rgba(15,23,42,0.22)] z-30"
              />

              {/* Business card (foreground bottom-center-left) */}
              <img
                src="/images/hero-card.jpg"
                alt="Визитка Мария Лебедева"
                className="absolute left-[18%] bottom-[4%] w-[210px] sm:w-[225px] aspect-[9/5] object-cover shadow-[0_18px_38px_rgba(15,23,42,0.24)] border border-[#E2E8F0] z-40"
              />
            </div>
          </div>
        </section>

        {/* Four Steps Section */}
        <section
          id="how-it-works"
          className="max-w-[1160px] mx-auto px-6 py-12"
        >
          <h2 className="text-[26px] font-bold text-[#0F172A] mb-7">
            Четыре шага от идеи до тиража
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((item) => (
              <div
                key={item.num}
                className="bg-white border border-[#E2E8F0] p-5 flex flex-col gap-3"
              >
                <div className="h-6 w-6 rounded-full bg-[#1D5BFF] text-white text-[12px] font-semibold flex items-center justify-center">
                  {item.num}
                </div>
                <div className="text-[15px] font-semibold text-[#0F172A]">
                  {item.title}
                </div>
                <p className="text-[13px] text-[#64748B] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Products Grid Section */}
        <section id="products" className="max-w-[1160px] mx-auto px-6 py-10">
          <h2 className="text-[26px] font-bold text-[#0F172A] mb-7">
            Что можно напечатать
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCT_CARDS.map((card) => (
              <button
                key={card.type}
                type="button"
                onClick={() => onStartCreate(card.type)}
                className="group text-left bg-white border border-[#E2E8F0] hover:border-[#1D5BFF] rounded-none transition-colors overflow-hidden flex flex-col"
              >
                <div className="h-44 w-full bg-[#0C1B2E] overflow-hidden">
                  <img
                    src={card.imageSrc}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="p-4">
                  <div className="text-[15px] font-semibold text-[#0F172A] group-hover:text-[#1D5BFF] transition-colors">
                    {card.title}
                  </div>
                  <div className="text-[12px] text-[#64748B] mt-0.5">
                    {card.spec}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Dark Banner CTA */}
        <section className="max-w-[1160px] mx-auto px-6 py-10">
          <div className="bg-[#0C1B2E] px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <h2 className="text-[24px] sm:text-[26px] font-bold text-white leading-snug">
              Первый макет — бесплатно.
              <br />
              Платите только за тираж.
            </h2>

            <button
              type="button"
              onClick={() => onStartCreate('flyer')}
              className="h-11 px-6 bg-[#93B4FF] text-[#0F172A] text-[14px] font-semibold rounded-none transition-transform duration-150 hover:scale-[1.05] shrink-0"
            >
              Создать макет
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white mt-8">
        <div className="max-w-[1160px] mx-auto px-6 py-7 grid grid-cols-1 sm:grid-cols-3 gap-6 text-[13px] text-[#64748B]">
          <div className="flex flex-col justify-between gap-3">
            <span className="text-[16px] font-semibold text-[#0F172A]">
              PrintAI
            </span>
            <span className="text-[12px]">
              © 2026 PrintAI. Все права защищены.
            </span>
          </div>

          <div className="flex flex-col gap-2 sm:items-center">
            <button
              type="button"
              onClick={() => scrollToSection('products')}
              className="hover:text-[#0F172A] rounded-none"
            >
              Продукция
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="hover:text-[#0F172A] rounded-none"
            >
              Как это работает
            </button>
          </div>

          <div className="flex flex-col gap-1.5 sm:items-end text-[12px]">
            <span>Email: info@printai.ru</span>
            <span>Telegram: @PrintAI</span>
            <span className="text-[#94A3B8]">Политика конфиденциальности</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
