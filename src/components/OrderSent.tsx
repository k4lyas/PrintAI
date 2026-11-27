import React from 'react';
import { Check, Download, Loader2 } from 'lucide-react';
import {
  DELIVERY_PRICE,
  PAPER_OPTIONS,
  PRINT_HOUSE_OPTIONS,
  PRODUCT_PRESETS,
  QUANTITY_OPTIONS,
  calculateQuantityPricing,
  formatRub,
} from '../data/presets';
import type { OrderConfig, PrintDesignState } from '../types/printai';

interface OrderSentProps {
  orderNumber: number;
  design: PrintDesignState;
  orderConfig: OrderConfig;
  isExportingPdf: boolean;
  onDownloadPdf: () => void;
  onNewLayout: () => void;
}

export const OrderSent: React.FC<OrderSentProps> = ({
  orderNumber,
  design,
  orderConfig,
  isExportingPdf,
  onDownloadPdf,
  onNewLayout,
}) => {
  const productLabel = PRODUCT_PRESETS[design.productType].label;
  const formatLabel =
    design.productType === 'card' && design.useCardStandardSize
      ? design.orientation === 'horizontal'
        ? '90×50 мм'
        : '50×90 мм'
      : `${design.format} (${
          design.orientation === 'vertical' ? 'верт.' : 'гориз.'
        })`;

  const paperLabel =
    PAPER_OPTIONS.find((p) => p.id === orderConfig.paperId)?.label ??
    PAPER_OPTIONS[0].label;

  const printHouse =
    PRINT_HOUSE_OPTIONS.find((ph) => ph.id === orderConfig.printHouseId) ??
    PRINT_HOUSE_OPTIONS[0];

  const baseOpt =
    QUANTITY_OPTIONS.find((q) => q.quantity === orderConfig.quantity) ??
    QUANTITY_OPTIONS[2];

  const pricing = calculateQuantityPricing(
    baseOpt.baseUnitPrice,
    design.productType,
    orderConfig.paperId,
    orderConfig.printHouseId,
    baseOpt.quantity
  );

  const totalPrice = pricing.printCost + DELIVERY_PRICE;
  const customerEmail =
    design.content.email.trim() || 'info@zerno-coffee.ru';
  const brandLabel = design.content.brandName.trim() || 'Без названия';

  return (
    <main className="flex-1 bg-[#F4F6FA] flex items-center justify-center p-6 overflow-y-auto">
      <div className="w-full max-w-[780px] bg-white border border-[#E2E8F0] p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0">
        {/* Left Column: Status & Tracker */}
        <div className="md:pr-9 md:border-r md:border-[#E2E8F0]">
          <div className="h-9 w-9 rounded-full bg-[#1D5BFF] text-white flex items-center justify-center mb-5">
            <Check className="h-5 w-5 stroke-[2.5]" />
          </div>

          <h1 className="text-[22px] font-semibold text-[#0F172A] leading-tight">
            Заказ передан в типографию
          </h1>

          <p className="text-[13px] text-[#64748B] mt-3 leading-relaxed">
            Заказ № {orderNumber}. Макет и параметры печати отправлены
            автоматически, подтверждение придёт на{' '}
            <span className="text-[#0F172A] font-medium">{customerEmail}</span>.
          </p>

          {/* Status Tracker */}
          <div className="mt-7 space-y-5 relative">
            {/* Step 1: Done */}
            <div className="flex items-start gap-3.5 relative">
              <div className="relative z-10 h-6 w-6 rounded-full bg-[#1D5BFF] text-white flex items-center justify-center shrink-0">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </div>
              <div className="absolute left-[11px] top-6 bottom-[-20px] w-[2px] bg-[#CBD5E1]" />
              <div>
                <div className="text-[14px] font-semibold text-[#0F172A]">
                  Заказ принят
                </div>
                <div className="text-[12px] text-[#64748B]">
                  Типография получила файл ({printHouse.label})
                </div>
              </div>
            </div>

            {/* Step 2: Pending */}
            <div className="flex items-start gap-3.5 relative">
              <div className="relative z-10 h-6 w-6 rounded-full bg-white border border-[#CBD5E1] flex items-center justify-center shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-[#94A3B8]" />
              </div>
              <div className="absolute left-[11px] top-6 bottom-[-20px] w-0 border-l-2 border-dashed border-[#CBD5E1]" />
              <div>
                <div className="text-[14px] font-medium text-[#64748B]">
                  В печати
                </div>
                <div className="text-[12px] text-[#94A3B8]">
                  {printHouse.turnaround}
                </div>
              </div>
            </div>

            {/* Step 3: Pending */}
            <div className="flex items-start gap-3.5 relative">
              <div className="relative z-10 h-6 w-6 rounded-full bg-white border border-[#CBD5E1] flex items-center justify-center shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-[#94A3B8]" />
              </div>
              <div>
                <div className="text-[14px] font-medium text-[#64748B]">
                  Готов к выдаче
                </div>
                <div className="text-[12px] text-[#94A3B8]">
                  Мы сообщим по email
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Actions */}
        <div className="md:pl-9 flex flex-col justify-between">
          <div>
            <h2 className="text-[16px] font-semibold text-[#0F172A] mb-4">
              Ваш заказ
            </h2>

            <div className="space-y-2 text-[13px] text-[#64748B]">
              <div>
                {productLabel} {formatLabel}, 4+0
              </div>
              <div>{paperLabel}</div>
              <div>{orderConfig.quantity} шт.</div>
              <div className="text-[#0F172A] font-medium">{brandLabel}</div>
            </div>

            <div className="my-5 border-t border-[#E2E8F0]" />

            <div className="text-[24px] font-semibold text-[#0F172A]">
              {formatRub(totalPrice)}
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              disabled={isExportingPdf}
              onClick={onDownloadPdf}
              className="w-full h-11 rounded-none border border-[#CBD5E1] bg-white hover:bg-[#0B1B3A] hover:text-[#FFFFFF] hover:border-[#0B1B3A] disabled:opacity-60 text-[14px] font-medium text-[#0F172A] inline-flex items-center justify-center gap-2 transition-colors"
            >
              {isExportingPdf ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Формируем PDF...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Скачать PDF
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onNewLayout}
              className="w-full h-11 rounded-none bg-[#1D5BFF] text-white text-[14px] font-medium transition-transform duration-150 hover:scale-[1.05]"
            >
              Новый макет
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
