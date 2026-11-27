import type {
  ColorPalette,
  CustomColors,
  FontFamilyName,
  Orientation,
  PaperFormat,
  PaperId,
  PrintHouseId,
  ProductPreset,
  ProductType,
  QuantityOption,
} from '../types/printai';

export const FONT_OPTIONS: { value: FontFamilyName; label: string }[] = [
  { value: 'Inter', label: 'Inter' },
  { value: 'Montserrat', label: 'Montserrat' },
  { value: 'Playfair Display', label: 'Playfair Display' },
  { value: 'Oswald', label: 'Oswald' },
];

export const DEFAULT_CUSTOM_COLORS: CustomColors = {
  bgDark: '#0C1B2E',
  primary: '#1D5BFF',
  secondary: '#93B4FF',
};

function getLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0;
  const r = parseInt(clean.substring(0, 2), 16) / 255;
  const g = parseInt(clean.substring(2, 4), 16) / 255;
  const b = parseInt(clean.substring(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function buildPaletteFromCustomColors(
  colors: CustomColors
): ColorPalette {
  const darkLum = getLuminance(colors.bgDark);
  const secLum = getLuminance(colors.secondary);

  return {
    id: 'custom',
    name: 'Своя палитра',
    bgDark: colors.bgDark,
    bgLight: '#F8FAFC',
    primary: colors.primary,
    secondary: colors.secondary,
    textOnDark: darkLum > 0.55 ? '#0F172A' : '#FFFFFF',
    textOnLight: '#0F172A',
    badgeText: secLum > 0.45 ? '#0F172A' : '#FFFFFF',
  };
}

export const PRODUCT_PRESETS: Record<ProductType, ProductPreset> = {
  flyer: {
    id: 'flyer',
    label: 'Листовка',
    defaultFormat: 'A4',
    defaultUseCardSize: false,
    defaultOrientation: 'vertical',
    defaultVariant: 1,
    defaultColors: {
      bgDark: '#0C1B2E',
      primary: '#1D5BFF',
      secondary: '#93B4FF',
    },
    defaultPrompt:
      'Листовка для кофейни. Акция: второй капучино в подарок. Спокойная синяя палитра, крупный заголовок.',
    priceMultiplier: 1.0,
    content: {
      brandName: 'Зерно',
      logoUrl: null,
      headline: 'Утро начинается с зерна',
      subtitle: 'Второй капучино в подарок',
      address: 'ул. Республики, 45',
      phone: '+7 (3452) 20-30-40',
      email: 'info@zerno-coffee.ru',
      headlineFont: 'Inter',
      bodyFont: 'Inter',
    },
  },
  card: {
    id: 'card',
    label: 'Визитка',
    defaultFormat: 'A6',
    defaultUseCardSize: true,
    defaultOrientation: 'horizontal',
    defaultVariant: 3,
    defaultColors: {
      bgDark: '#0C1B2E',
      primary: '#1D5BFF',
      secondary: '#93B4FF',
    },
    defaultPrompt:
      'Деловая визитка 90×50 мм для студии дизайна интерьеров. Лаконичный стиль, акцент на имя и контакты.',
    priceMultiplier: 0.55,
    content: {
      brandName: 'Форма',
      logoUrl: null,
      headline: 'Мария Лебедева',
      subtitle: 'Дизайнер интерьеров • жилые и коммерческие пространства',
      address: 'ул. 8 Марта, 2/1',
      phone: '+7 (912) 340-18-90',
      email: 'lebedeva@forma-design.ru',
      headlineFont: 'Playfair Display',
      bodyFont: 'Inter',
    },
  },
  booklet: {
    id: 'booklet',
    label: 'Буклет',
    defaultFormat: 'A4',
    defaultUseCardSize: false,
    defaultOrientation: 'horizontal',
    defaultVariant: 2,
    defaultColors: {
      bgDark: '#064E3B',
      primary: '#10B981',
      secondary: '#A7F3D0',
    },
    defaultPrompt:
      'Имиджевый буклет A4 горизонтальный для центра здоровья и йоги. Акцент на презентацию программ и запись.',
    priceMultiplier: 1.45,
    content: {
      brandName: 'Баланс',
      logoUrl: null,
      headline: 'Гармония тела и дыхания',
      subtitle: 'Абонемент новичка: 3 групповые практики по цене одной',
      address: 'ул. Малыгина, 14',
      phone: '+7 (3452) 38-90-15',
      email: 'balance@yoga-studio.ru',
      headlineFont: 'Playfair Display',
      bodyFont: 'Montserrat',
    },
  },
  poster: {
    id: 'poster',
    label: 'Постер',
    defaultFormat: 'A4',
    defaultUseCardSize: false,
    defaultOrientation: 'vertical',
    defaultVariant: 1,
    defaultColors: {
      bgDark: '#4C0519',
      primary: '#E11D48',
      secondary: '#FECDD3',
    },
    defaultPrompt:
      'Афишный постер для вечерней выставки и дегустации. Глубокая бордовая палитра, выразительная типографика.',
    priceMultiplier: 1.8,
    content: {
      brandName: 'Галерея Марс',
      logoUrl: null,
      headline: 'Ночь современного искусства',
      subtitle: 'Открытие экспозиции • 18 декабря в 19:00',
      address: 'ул. Хохрякова, 10',
      phone: '+7 (3452) 60-44-11',
      email: 'tickets@mars-art.ru',
      headlineFont: 'Montserrat',
      bodyFont: 'Inter',
    },
  },
};

export const PAPER_OPTIONS: { id: PaperId; label: string; multiplier: number }[] = [
  { id: 'coated_130', label: 'Мелованная 130 г/м²', multiplier: 1.0 },
  { id: 'coated_170', label: 'Мелованная 170 г/м²', multiplier: 1.2 },
  { id: 'designer_300', label: 'Дизайнерская 300 г/м²', multiplier: 1.6 },
];

export const PRINT_HOUSE_OPTIONS: {
  id: PrintHouseId;
  label: string;
  turnaround: string;
  speedMultiplier: number;
}[] = [
  {
    id: 'tyumen_partner',
    label: 'Партнёрская типография (Тюмень)',
    turnaround: 'Срок: 3 рабочих дня',
    speedMultiplier: 1.0,
  },
  {
    id: 'express_24h',
    label: 'Экспресс-печать 24ч',
    turnaround: 'Срок: 1 рабочий день',
    speedMultiplier: 1.25,
  },
];

export const QUANTITY_OPTIONS: { quantity: QuantityOption; baseUnitPrice: number }[] = [
  { quantity: 100, baseUnitPrice: 18 },
  { quantity: 300, baseUnitPrice: 9.5 },
  { quantity: 500, baseUnitPrice: 7.2 },
  { quantity: 1000, baseUnitPrice: 4.9 },
];

export const DELIVERY_PRICE = 350;

export function getDimensionsMm(
  productType: ProductType,
  format: PaperFormat,
  useCardStandardSize: boolean,
  orientation: Orientation
): { widthMm: number; heightMm: number; label: string } {
  let w: number;
  let h: number;
  let baseLabel: string = format;

  if (productType === 'card' && useCardStandardSize) {
    w = 90;
    h = 50;
    baseLabel = '90×50';
    return orientation === 'horizontal'
      ? { widthMm: w, heightMm: h, label: `${baseLabel} мм` }
      : { widthMm: h, heightMm: w, label: `50×90 мм` };
  }

  switch (format) {
    case 'A4':
      w = 210;
      h = 297;
      break;
    case 'A5':
      w = 148;
      h = 210;
      break;
    case 'A6':
      w = 105;
      h = 148;
      break;
  }

  return orientation === 'vertical'
    ? { widthMm: w, heightMm: h, label: `${baseLabel}, ${w} × ${h} мм` }
    : { widthMm: h, heightMm: w, label: `${baseLabel}, ${h} × ${w} мм` };
}

export function calculateQuantityPricing(
  baseUnitPrice: number,
  productType: ProductType,
  paperId: PaperId,
  printHouseId: PrintHouseId,
  quantity: QuantityOption
): { unitPrice: number; printCost: number } {
  const productMult = PRODUCT_PRESETS[productType].priceMultiplier;
  const paperMult = PAPER_OPTIONS.find((p) => p.id === paperId)?.multiplier ?? 1.0;
  const speedMult =
    PRINT_HOUSE_OPTIONS.find((ph) => ph.id === printHouseId)?.speedMultiplier ?? 1.0;

  const unitPrice = Math.round(baseUnitPrice * productMult * paperMult * speedMult * 10) / 10;
  const printCost = Math.round(unitPrice * quantity);
  return { unitPrice, printCost };
}

export function formatRub(value: number): string {
  return `${value.toLocaleString('ru-RU')} ₽`;
}
