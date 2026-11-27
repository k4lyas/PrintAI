import React, { useRef } from 'react';
import {
  Paperclip,
  Pencil,
  RotateCw,
  Trash2,
} from 'lucide-react';
import {
  FONT_OPTIONS,
  getDimensionsMm,
} from '../data/presets';
import type {
  CustomColors,
  FlyerContent,
  FontFamilyName,
  LayoutVariant,
  PaperFormat,
  PrintDesignState,
} from '../types/printai';
import { FlyerCanvas } from './FlyerCanvas';
import { SelectField } from './SelectField';

interface FlyerEditorProps {
  design: PrintDesignState;
  isGenerating: boolean;
  onUpdateDesign: (updater: (prev: PrintDesignState) => PrintDesignState) => void;
  onUpdateContent: (patch: Partial<FlyerContent>) => void;
  onGenerateLayout: () => void;
}

const FORMATS: PaperFormat[] = ['A4', 'A5', 'A6'];
const VARIANTS: LayoutVariant[] = [1, 2, 3];

const PALETTE_SLOTS: { key: keyof CustomColors; label: string }[] = [
  { key: 'bgDark', label: 'Фон' },
  { key: 'primary', label: 'Акцент' },
  { key: 'secondary', label: 'Плашка' },
];

export const FlyerEditor: React.FC<FlyerEditorProps> = ({
  design,
  isGenerating,
  onUpdateDesign,
  onUpdateContent,
  onGenerateLayout,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const dims = getDimensionsMm(
    design.productType,
    design.format,
    design.useCardStandardSize,
    design.orientation
  );

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (design.content.logoUrl) {
      URL.revokeObjectURL(design.content.logoUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    onUpdateContent({ logoUrl: objectUrl });
    e.target.value = '';
  };

  const handleRemoveLogo = () => {
    if (design.content.logoUrl) {
      URL.revokeObjectURL(design.content.logoUrl);
    }
    onUpdateContent({ logoUrl: null });
  };

  const handleColorChange = (key: keyof CustomColors, value: string) => {
    onUpdateDesign((prev) => ({
      ...prev,
      customColors: {
        ...prev.customColors,
        [key]: value,
      },
    }));
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
      {/* Left Panel: AI Generation */}
      <aside className="w-full lg:w-[310px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-[#E2E8F0] p-5 overflow-y-auto panel-scroll">
        <div className="space-y-5">
          <div>
            <h2 className="text-[16px] font-semibold text-[#0F172A] mb-1">
              Опишите листовку
            </h2>
            <p className="text-[12px] text-[#64748B] mb-2">
              Что нужно показать?
            </p>

            <textarea
              value={design.prompt}
              onChange={(e) =>
                onUpdateDesign((prev) => ({ ...prev, prompt: e.target.value }))
              }
              rows={4}
              placeholder="Опишите идею, акцию, стиль..."
              className="w-full rounded-none border border-[#E2E8F0] bg-white px-3 py-2 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D5BFF] resize-none leading-relaxed"
            />
          </div>

          {/* Format & Orientation */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-medium text-[#64748B]">
                Формат
              </span>
              <span className="text-[11px] text-[#94A3B8]">{dims.label}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {design.productType === 'card' && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      useCardStandardSize: true,
                    }))
                  }
                  className={`h-9 px-2.5 rounded-none text-[12px] font-medium border transition-colors ${
                    design.useCardStandardSize
                      ? 'border-[#1D5BFF] bg-[#EFF4FF] text-[#1D5BFF]'
                      : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`}
                >
                  90×50
                </button>
              )}

              {FORMATS.map((fmt) => {
                const isActive =
                  design.format === fmt && !design.useCardStandardSize;
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() =>
                      onUpdateDesign((prev) => ({
                        ...prev,
                        format: fmt,
                        useCardStandardSize: false,
                      }))
                    }
                    className={`h-9 px-3 rounded-none text-[13px] font-medium border transition-colors ${
                      isActive
                        ? 'border-[#1D5BFF] bg-[#EFF4FF] text-[#1D5BFF]'
                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {fmt}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    orientation:
                      prev.orientation === 'vertical'
                        ? 'horizontal'
                        : 'vertical',
                  }))
                }
                className="flex-1 h-9 px-2.5 rounded-none border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[12px] font-medium text-[#0F172A] inline-flex items-center justify-center gap-1.5 transition-colors"
                title="Переключить ориентацию"
              >
                <RotateCw className="h-3.5 w-3.5 text-[#64748B]" />
                {design.orientation === 'vertical'
                  ? 'Вертикально'
                  : 'Горизонтально'}
              </button>
            </div>
          </div>

          {/* Generate Button */}
          <button
            type="button"
            disabled={isGenerating}
            onClick={onGenerateLayout}
            className="w-full h-10 rounded-none bg-[#1D5BFF] disabled:opacity-70 text-white text-[13px] font-medium inline-flex items-center justify-center transition-transform duration-150 hover:scale-[1.05]"
          >
            Сгенерировать макет
          </button>

          {/* Manual RGB Palette Picker (3 squares matching mockup) */}
          <div>
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="text-[12px] font-medium text-[#64748B]">
                Палитра
              </span>
              <Pencil className="h-3 w-3 text-[#64748B]" />
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {PALETTE_SLOTS.map((slot) => {
                const currentHex = design.customColors[slot.key];
                return (
                  <label
                    key={slot.key}
                    title={`Выбрать цвет: ${slot.label} (${currentHex})`}
                    className="group relative block cursor-pointer"
                  >
                    <div
                      className="aspect-square w-full border border-[#E2E8F0] group-hover:border-[#1D5BFF] transition-colors"
                      style={{ backgroundColor: currentHex }}
                    />
                    <input
                      type="color"
                      value={currentHex}
                      onChange={(e) =>
                        handleColorChange(slot.key, e.target.value)
                      }
                      aria-label={`Выбрать RGB цвет (${slot.label})`}
                      className="sr-only"
                    />
                    <span className="mt-1 block text-[10px] text-[#64748B] text-center uppercase">
                      {slot.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {/* Center Canvas */}
      <main className="flex-1 bg-[#F4F6FA] flex flex-col items-center justify-between py-5 px-6 overflow-y-auto">
        {/* Top bleed & safe-zone toggle */}
        <div className="flex items-center justify-center mb-3">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none px-3 py-1.5 bg-white border border-[#E2E8F0] text-[12px] text-[#334155] hover:border-[#CBD5E1] transition-colors">
            <input
              type="checkbox"
              checked={design.showBleedGuides}
              onChange={(e) =>
                onUpdateDesign((prev) => ({
                  ...prev,
                  showBleedGuides: e.target.checked,
                }))
              }
              className="h-3.5 w-3.5 rounded-none border-[#CBD5E1] text-[#1D5BFF] focus:ring-[#1D5BFF]"
            />
            Показать вылеты (3 мм) и безопасную зону (5 мм)
          </label>
        </div>

        {/* Flyer Preview */}
        <div className="flex-1 flex items-center justify-center w-full py-2">
          <FlyerCanvas
            design={design}
            isGenerating={isGenerating}
            maxWidth={430}
            maxHeight={490}
          />
        </div>

        {/* Bottom Variant Switcher */}
        <div className="flex items-center gap-2 mt-3">
          {VARIANTS.map((v) => {
            const isActive = design.variant === v;
            return (
              <button
                key={v}
                type="button"
                onClick={() =>
                  onUpdateDesign((prev) => ({ ...prev, variant: v }))
                }
                className={`w-8 h-8 rounded-none text-[13px] font-medium border transition-colors ${
                  isActive
                    ? 'border-[#1D5BFF] bg-[#EFF4FF] text-[#1D5BFF]'
                    : 'border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#0F172A] hover:border-[#CBD5E1]'
                }`}
              >
                {v}
              </button>
            );
          })}
        </div>
      </main>

      {/* Right Panel: Content */}
      <aside className="w-full lg:w-[310px] shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-[#E2E8F0] p-5 overflow-y-auto panel-scroll">
        <div className="space-y-4">
          <h2 className="text-[16px] font-semibold text-[#0F172A]">Контент</h2>

          {/* Brand & Logo */}
          <div className="space-y-2">
            <label className="block text-[12px] font-medium text-[#64748B]">
              Название бренда
            </label>
            <input
              type="text"
              value={design.content.brandName}
              onChange={(e) => onUpdateContent({ brandName: e.target.value })}
              placeholder="Например: Зерно"
              className="w-full h-9 rounded-none border border-[#E2E8F0] px-3 text-[13px] text-[#0F172A] focus:outline-none focus:border-[#1D5BFF]"
            />

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleLogoChange}
              className="hidden"
            />

            {!design.content.logoUrl ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-9 rounded-none border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] px-3 text-[13px] text-[#334155] flex items-center justify-between transition-colors"
              >
                <span>Прикрепить логотип</span>
                <Paperclip className="h-3.5 w-3.5 text-[#64748B]" />
              </button>
            ) : (
              <div className="flex items-center justify-between gap-2 p-2 border border-[#E2E8F0] bg-[#F8FAFC]">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={design.content.logoUrl}
                    alt="Логотип"
                    className="h-7 w-7 object-contain bg-white border border-[#E2E8F0]"
                  />
                  <span className="text-[12px] text-[#0F172A] font-medium truncate">
                    Логотип загружен
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveLogo}
                  className="p-1 text-[#64748B] hover:text-red-600 transition-colors rounded-none"
                  title="Удалить логотип"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Main Headline */}
          <div>
            <label className="block text-[12px] font-medium text-[#64748B] mb-1.5">
              Главный заголовок
            </label>
            <input
              type="text"
              value={design.content.headline}
              onChange={(e) => onUpdateContent({ headline: e.target.value })}
              placeholder="Главный заголовок макета"
              className="w-full h-9 rounded-none border border-[#E2E8F0] px-3 text-[13px] text-[#0F172A] focus:outline-none focus:border-[#1D5BFF]"
            />
          </div>

          {/* Subtitle / Offer */}
          <div>
            <label className="block text-[12px] font-medium text-[#64748B] mb-1.5">
              Подзаголовок
            </label>
            <textarea
              value={design.content.subtitle}
              onChange={(e) => onUpdateContent({ subtitle: e.target.value })}
              rows={2}
              placeholder="Акция, спецпредложение или описание"
              className="w-full rounded-none border border-[#E2E8F0] px-3 py-2 text-[13px] text-[#0F172A] focus:outline-none focus:border-[#1D5BFF] resize-none leading-snug"
            />
          </div>

          {/* Contacts */}
          <div className="space-y-2">
            <label className="block text-[12px] font-medium text-[#64748B]">
              Контакты
            </label>
            <input
              type="text"
              value={design.content.address}
              onChange={(e) => onUpdateContent({ address: e.target.value })}
              placeholder="Адрес"
              className="w-full h-9 rounded-none border border-[#E2E8F0] px-3 text-[13px] text-[#0F172A] focus:outline-none focus:border-[#1D5BFF]"
            />
            <input
              type="text"
              value={design.content.phone}
              onChange={(e) => onUpdateContent({ phone: e.target.value })}
              placeholder="Телефон"
              className="w-full h-9 rounded-none border border-[#E2E8F0] px-3 text-[13px] text-[#0F172A] focus:outline-none focus:border-[#1D5BFF]"
            />
            <input
              type="email"
              value={design.content.email}
              onChange={(e) => onUpdateContent({ email: e.target.value })}
              placeholder="Email"
              className="w-full h-9 rounded-none border border-[#E2E8F0] px-3 text-[13px] text-[#0F172A] focus:outline-none focus:border-[#1D5BFF]"
            />
          </div>

          {/* Fonts (aligned via SelectField) */}
          <div className="space-y-2 pt-1">
            <label className="block text-[12px] font-medium text-[#64748B]">
              Шрифты
            </label>
            <div>
              <span className="block text-[11px] text-[#94A3B8] mb-1">
                Шрифт заголовка
              </span>
              <SelectField
                ariaLabel="Шрифт заголовка"
                value={design.content.headlineFont}
                options={FONT_OPTIONS}
                onChange={(val) =>
                  onUpdateContent({ headlineFont: val as FontFamilyName })
                }
              />
            </div>

            <div>
              <span className="block text-[11px] text-[#94A3B8] mb-1">
                Шрифт текста
              </span>
              <SelectField
                ariaLabel="Шрифт текста"
                value={design.content.bodyFont}
                options={FONT_OPTIONS}
                onChange={(val) =>
                  onUpdateContent({ bodyFont: val as FontFamilyName })
                }
              />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
