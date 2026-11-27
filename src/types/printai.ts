export type Step = 'home' | 'editor' | 'checker' | 'order_sent';

export type ProductType = 'flyer' | 'card' | 'booklet' | 'poster';

export type PaperFormat = 'A4' | 'A5' | 'A6';

export type Orientation = 'vertical' | 'horizontal';

export type LayoutVariant = 1 | 2 | 3;

export type FontFamilyName = 'Inter' | 'Montserrat' | 'Playfair Display' | 'Oswald';

export interface CustomColors {
  bgDark: string;
  primary: string;
  secondary: string;
}

export interface ColorPalette {
  id: string;
  name: string;
  bgDark: string;
  bgLight: string;
  primary: string;
  secondary: string;
  textOnDark: string;
  textOnLight: string;
  badgeText: string;
}

export interface FlyerContent {
  brandName: string;
  logoUrl: string | null;
  headline: string;
  subtitle: string;
  address: string;
  phone: string;
  email: string;
  headlineFont: FontFamilyName;
  bodyFont: FontFamilyName;
}

export type PaperId = 'coated_130' | 'coated_170' | 'designer_300';

export type PrintHouseId = 'tyumen_partner' | 'express_24h';

export type QuantityOption = 100 | 300 | 500 | 1000;

export interface PrintDesignState {
  productType: ProductType;
  format: PaperFormat;
  useCardStandardSize: boolean;
  orientation: Orientation;
  variant: LayoutVariant;
  prompt: string;
  customColors: CustomColors;
  showBleedGuides: boolean;
  content: FlyerContent;
}

export interface OrderConfig {
  paperId: PaperId;
  quantity: QuantityOption;
  printHouseId: PrintHouseId;
}

export interface ProductPreset {
  id: ProductType;
  label: string;
  defaultFormat: PaperFormat;
  defaultUseCardSize: boolean;
  defaultOrientation: Orientation;
  defaultVariant: LayoutVariant;
  defaultColors: CustomColors;
  defaultPrompt: string;
  priceMultiplier: number;
  content: FlyerContent;
}
