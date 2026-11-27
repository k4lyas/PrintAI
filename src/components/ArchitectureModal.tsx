import React from 'react';
import { Layers, Server, TrendingUp, X } from 'lucide-react';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="arch-modal-title"
        className="w-full max-w-2xl bg-white border border-[#E2E8F0] rounded-xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0]">
          <div>
            <h2
              id="arch-modal-title"
              className="text-[17px] font-semibold text-[#0F172A]"
            >
              Архитектура РФ и экономика сервиса
            </h2>
            <p className="text-[12px] text-[#64748B] mt-0.5">
              Техническая справка для запуска и масштабирования PrintAI
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F4F6FA] transition-colors"
            aria-label="Закрыть"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Block 1 */}
          <div className="p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#0F172A] mb-1.5">
              <Server className="h-4 w-4 text-[#1D5BFF]" />
              1. Стек для работы в РФ без VPN и по 152-ФЗ
            </div>
            <ul className="text-[13px] text-[#334155] space-y-1 leading-relaxed">
              <li>
                • <span className="font-medium text-[#0F172A]">Генерация графики:</span>{' '}
                Kandinsky / Шедеврум API.
              </li>
              <li>
                • <span className="font-medium text-[#0F172A]">Генерация текстов и офферов:</span>{' '}
                YandexGPT / GigaChat.
              </li>
              <li>
                • <span className="font-medium text-[#0F172A]">Инфраструктура и платежи:</span>{' '}
                хостинг и БД на серверах в РФ (152-ФЗ), эквайринг через ЮKassa / Т-Банк.
              </li>
            </ul>
          </div>

          {/* Block 2 */}
          <div className="p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#0F172A] mb-1.5">
              <TrendingUp className="h-4 w-4 text-[#1D5BFF]" />
              2. Юнит-экономика
            </div>
            <p className="text-[13px] text-[#334155] leading-relaxed">
              Себестоимость генерации 3 вариантов макета составляет{' '}
              <span className="font-semibold text-[#0F172A]">~1.5–3 ₽</span>. Первый макет
              предоставляется бесплатно для привлечения в воронку, монетизация строится
              через комиссию с тиража (<span className="font-semibold text-[#0F172A]">15–20%</span>)
              или B2B-подписку для типографий (<span className="font-semibold text-[#0F172A]">White Label</span>).
            </p>
          </div>

          {/* Block 3 */}
          <div className="p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#0F172A] mb-1.5">
              <Layers className="h-4 w-4 text-[#1D5BFF]" />
              3. Обоснование MVP
            </div>
            <p className="text-[13px] text-[#334155] leading-relaxed">
              На текущем этапе вынесен только клиентский движок вёрстки, пре-пресс проверки
              и расчётов без затрат на платные AI API, чтобы быстро протестировать UX,
              гибкость шаблонов и сквозной сценарий заказа печати.
            </p>
          </div>
        </div>

        <div className="px-6 py-3.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#1D5BFF] hover:bg-[#1648CC] text-white text-[13px] font-medium px-4 py-2 rounded-md transition-colors"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
};
