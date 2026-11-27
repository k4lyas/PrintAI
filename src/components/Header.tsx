import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PRODUCT_PRESETS } from '../data/presets';
import type { ProductType, Step } from '../types/printai';

interface HeaderProps {
  step: Exclude<Step, 'home'>;
  productType: ProductType;
  onSelectProduct: (type: ProductType) => void;
  onGoToStep: (step: Step) => void;
}

const PRODUCT_ORDER: ProductType[] = ['flyer', 'card', 'booklet', 'poster'];

export const Header: React.FC<HeaderProps> = ({
  step,
  productType,
  onSelectProduct,
  onGoToStep,
}) => {
  return (
    <header className="relative h-14 w-full shrink-0 bg-white border-b border-[#E2E8F0] px-6 flex items-center justify-between">
      {/* Left section */}
      <div className="flex items-center gap-6 z-10">
        <button
          type="button"
          onClick={() => onGoToStep('home')}
          className="text-[17px] font-semibold tracking-tight text-[#0F172A] hover:opacity-80 transition-opacity rounded-none"
        >
          PrintAI
        </button>

        {step === 'checker' && (
          <button
            type="button"
            onClick={() => onGoToStep('editor')}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] hover:text-[#0F172A] transition-colors rounded-none"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Вернуться в редактор
          </button>
        )}
      </div>

      {/* Center product tabs — centered relative to the central workspace (viewport center) */}
      {step === 'editor' && (
        <nav
          className="flex items-center gap-4 sm:gap-6 md:gap-8 h-full md:absolute md:left-1/2 md:-translate-x-1/2"
          aria-label="Тип продукции"
        >
          {PRODUCT_ORDER.map((type) => {
            const isActive = productType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => onSelectProduct(type)}
                className={`relative h-full flex items-center text-[14px] font-medium transition-colors rounded-none ${
                  isActive
                    ? 'text-[#0F172A]'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {PRODUCT_PRESETS[type].label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1D5BFF]" />
                )}
              </button>
            );
          })}
        </nav>
      )}

      {/* Right actions */}
      <div className="flex items-center gap-4 z-10">
        {step === 'editor' && (
          <button
            type="button"
            onClick={() => onGoToStep('checker')}
            className="inline-flex items-center gap-2 bg-[#1D5BFF] text-white text-[13px] font-medium px-4 py-2 rounded-none transition-transform duration-150 hover:scale-[1.05]"
          >
            Проверка и тираж
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}

        {step === 'checker' && (
          <button
            type="button"
            onClick={() => onGoToStep('order_sent')}
            className="inline-flex items-center gap-2 bg-[#1D5BFF] text-white text-[13px] font-medium px-4 py-2 rounded-none transition-transform duration-150 hover:scale-[1.05]"
          >
            Отправить в типографию
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </header>
  );
};
