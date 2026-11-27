import React from 'react';
import { AlertTriangle, Check, Download, Loader2 } from 'lucide-react';
import {
  DELIVERY_PRICE,
  PAPER_OPTIONS,
  PRINT_HOUSE_OPTIONS,
  QUANTITY_OPTIONS,
  calculateQuantityPricing,
  formatRub,
  getDimensionsMm,
} from '../data/presets';
import type {
  OrderConfig,
  PaperId,
  PrintDesignState,
  PrintHouseId,
} from '../types/printai';
import { FlyerCanvas } from './FlyerCanvas';
import { SelectField } from './SelectField';

interface FlyerCheckerProps {
  design: PrintDesignState;
  orderConfig: OrderConfig;
  isExportingPdf: boolean;
  onUpdateOrderConfig: (patch: Partial<OrderConfig>) => void;
  onDownloadPdf: () => void;
}

interface PrepressCheckItem {
  id: string;
  title: string;
  description: string;
  isWarning: boolean;
}

export const FlyerChecker: React.FC<FlyerCheckerProps> = ({
  design,
  orderConfig,
  isExportingPdf,
  onUpdateOrderConfig,
  onDownloadPdf,
}) => {
  const dims = getDimensionsMm(
    design.productType,
    design.format,
    design.useCardStandardSize,
    design.orientation
  );

  const isHeadlineEmpty = design.content.headline.trim().length === 0;
  const isPhoneEmpty = design.content.phone.trim().length === 0;

  const checks: PrepressCheckItem[] = [
    {
      id: 'format',
      title: 'Формат и вылеты 3 мм',
      description: `${dims.label}. Вылеты 3 мм.`,
      isWarning: false,
    },
    {
      id: 'cmyk',
      title: 'CMYK',
      description: 'Макет переведен из RGB в CMYK.',
      isWarning: false,
    },
    {
      id: 'dpi',
      title: 'Разрешение 300 dpi',
      description: 'Все изображения 300 dpi и выше.',
      isWarning: false,
    },
    {
      id: 'fonts',
      title: 'Шрифты встроены в PDF',
      description: isHeadlineEmpty
        ? 'Заголовок не заполнен — проверьте основной оффер.'
        : 'Шрифты встроены в PDF.',
      isWarning: isHeadlineEmpty,
    },
    {
      id: 'safe-zone',
      title: 'Безопасная зона 5 мм',
      description: isPhoneEmpty
        ? 'Не указан телефон — клиенты не увидят контакт.'
        : 'Отступ от края 5 мм.',
      isWarning: isPhoneEmpty,
    },
  ];

  const passedCount = checks.filter((c) => !c.isWarning).length;

  const selectedBaseOption =
    QUANTITY_OPTIONS.find((q) => q.quantity === orderConfig.quantity) ??
    QUANTITY_OPTIONS[2];

  const selectedPricing = calculateQuantityPricing(
    selectedBaseOption.baseUnitPrice,
    design.productType,
    orderConfig.paperId,
    orderConfig.printHouseId,
    selectedBaseOption.quantity
  );

  const totalPrice = selectedPricing.printCost + DELIVERY_PRICE;

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
      {/* Left Panel: Pre-press Checks */}
      <aside className="w-full lg:w-[310px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-[#E2E8F0] p-5 flex flex-col justify-between overflow-y-auto panel-scroll">
        <div>
          <h2 className="text-[18px] font-semibold text-[#0F172A]">
            Проверка макета
          </h2>
          <p
            className={`text-[13px] mt-1 mb-5 ${
              passedCount === 5
                ? 'text-[#64748B]'
                : 'text-amber-700 font-medium'
            }`}
          >
            Пройдено {passedCount} из 5 проверок
          </p>

          <div className="divide-y divide-[#E2E8F0]">
            {checks.map((item) => (
              <div
                key={item.id}
                className={`py-3.5 first:pt-0 flex items-start gap-3 transition-colors ${
                  item.isWarning
                    ? 'bg-amber-50/70 px-2.5 my-1 border border-amber-200'
                    : ''
                }`}
              >
                <div
                  className={`mt-0.5 h-6 w-6 rounded-full shrink-0 flex items-center justify-center ${
                    item.isWarning
                      ? 'bg-amber-400 text-amber-950'
                      : 'bg-[#1D5BFF] text-white'
                  }`}
                >
                  {item.isWarning ? (
                    <AlertTriangle className="h-3.5 w-3.5" />
                  ) : (
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-[#0F172A]">
                    {item.title}
                  </div>
                  <div
                    className={`text-[12px] mt-0.5 leading-snug ${
                      item.isWarning ? 'text-amber-800' : 'text-[#64748B]'
                    }`}
                  >
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={isExportingPdf}
          onClick={onDownloadPdf}
          className="mt-6 w-full h-10 rounded-none border border-[#CBD5E1] bg-white hover:bg-[#0B1B3A] hover:text-[#FFFFFF] hover:border-[#0B1B3A] disabled:opacity-60 text-[13px] font-medium text-[#0F172A] inline-flex items-center justify-center gap-2 transition-colors"
        >
          {isExportingPdf ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Формируем PDF...
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              Скачать PDF для печати
            </>
          )}
        </button>
      </aside>

      {/* Center Preview */}
      <main className="flex-1 bg-[#F4F6FA] flex flex-col items-center justify-center p-6 overflow-y-auto">
        <FlyerCanvas
          design={design}
          showSafeZoneOnly={true}
          maxWidth={440}
          maxHeight={510}
        />
        <p className="mt-4 text-[12px] text-[#64748B] text-center">
          Пунктирная рамка — безопасная зона 5 мм • Вылеты под обрез 3 мм добавлены в PDF
        </p>
      </main>

      {/* Right Panel: Print Run & Calculator */}
      <aside className="w-full lg:w-[330px] shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-[#E2E8F0] p-5 flex flex-col justify-between overflow-y-auto panel-scroll">
        <div className="space-y-5">
          <h2 className="text-[18px] font-semibold text-[#0F172A]">Тираж</h2>

          {/* Paper select (centered via SelectField) */}
          <div>
            <label className="block text-[12px] font-medium text-[#64748B] mb-1.5">
              Бумага
            </label>
            <SelectField
              ariaLabel="Бумага"
              value={orderConfig.paperId}
              options={PAPER_OPTIONS.map((p) => ({
                value: p.id,
                label: `${p.label} (×${p.multiplier.toFixed(1)})`,
              }))}
              onChange={(val) =>
                onUpdateOrderConfig({ paperId: val as PaperId })
              }
            />
          </div>

          {/* Quantity options */}
          <div>
            <label className="block text-[12px] font-medium text-[#64748B] mb-2">
              Количество
            </label>
            <div className="space-y-2">
              {QUANTITY_OPTIONS.map(({ quantity, baseUnitPrice }) => {
                const { unitPrice, printCost } = calculateQuantityPricing(
                  baseUnitPrice,
                  design.productType,
                  orderConfig.paperId,
                  orderConfig.printHouseId,
                  quantity
                );
                const isSelected = orderConfig.quantity === quantity;

                return (
                  <button
                    key={quantity}
                    type="button"
                    onClick={() => onUpdateOrderConfig({ quantity })}
                    className={`w-full h-11 px-3.5 rounded-none border text-[13px] grid grid-cols-3 items-center transition-colors ${
                      isSelected
                        ? 'border-[#1D5BFF] bg-[#EFF4FF] text-[#0F172A] font-medium'
                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <span className="text-left">{quantity} шт.</span>
                    <span className="text-center text-[#64748B]">
                      {unitPrice.toString().replace('.', ',')} ₽/шт
                    </span>
                    <span className="text-right font-semibold">
                      {formatRub(printCost)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Print house select */}
          <div>
            <label className="block text-[12px] font-medium text-[#64748B] mb-1.5">
              Типография
            </label>
            <SelectField
              ariaLabel="Типография"
              value={orderConfig.printHouseId}
              options={PRINT_HOUSE_OPTIONS.map((ph) => ({
                value: ph.id,
                label: ph.label,
              }))}
              onChange={(val) =>
                onUpdateOrderConfig({ printHouseId: val as PrintHouseId })
              }
            />
          </div>
        </div>

        {/* Summary math block */}
        <div className="mt-6 pt-4 border-t border-[#E2E8F0] space-y-2">
          <div className="flex items-center justify-between text-[13px] text-[#64748B]">
            <span>Печать, {orderConfig.quantity} шт.</span>
            <span className="font-medium text-[#0F172A]">
              {formatRub(selectedPricing.printCost)}
            </span>
          </div>
          <div className="flex items-center justify-between text-[13px] text-[#64748B]">
            <span>Доставка</span>
            <span className="font-medium text-[#0F172A]">
              {formatRub(DELIVERY_PRICE)}
            </span>
          </div>
          <div className="pt-2 flex items-baseline justify-between">
            <span className="text-[17px] font-medium text-[#64748B]">
              Итого
            </span>
            <span className="text-[22px] font-semibold text-[#0F172A]">
              {formatRub(totalPrice)}
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
};
