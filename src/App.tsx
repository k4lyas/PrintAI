import { useEffect, useRef, useState } from 'react';
import { FlyerCanvas } from './components/FlyerCanvas';
import { FlyerChecker } from './components/FlyerChecker';
import { FlyerEditor } from './components/FlyerEditor';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { OrderSent } from './components/OrderSent';
import { PRODUCT_PRESETS, getDimensionsMm } from './data/presets';
import type {
  FlyerContent,
  LayoutVariant,
  OrderConfig,
  PrintDesignState,
  ProductType,
  Step,
} from './types/printai';
import { exportLayoutToPdf } from './utils/pdfExport';

function createInitialDesign(productType: ProductType = 'flyer'): PrintDesignState {
  const preset = PRODUCT_PRESETS[productType];
  return {
    productType: preset.id,
    format: preset.defaultFormat,
    useCardStandardSize: preset.defaultUseCardSize,
    orientation: preset.defaultOrientation,
    variant: preset.defaultVariant,
    prompt: preset.defaultPrompt,
    customColors: { ...preset.defaultColors },
    showBleedGuides: false,
    content: { ...preset.content },
  };
}

const DEFAULT_ORDER_CONFIG: OrderConfig = {
  paperId: 'coated_130',
  quantity: 500,
  printHouseId: 'tyumen_partner',
};

export function App() {
  const [step, setStep] = useState<Step>('home');
  const [design, setDesign] = useState<PrintDesignState>(() =>
    createInitialDesign('flyer')
  );
  const [orderConfig, setOrderConfig] =
    useState<OrderConfig>(DEFAULT_ORDER_CONFIG);
  const [orderNumber, setOrderNumber] = useState<number>(1047);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  const exportCanvasRef = useRef<HTMLDivElement | null>(null);
  const generateTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (generateTimerRef.current !== null) {
        window.clearTimeout(generateTimerRef.current);
      }
    };
  }, []);

  const handleSelectProduct = (productType: ProductType) => {
    const preset = PRODUCT_PRESETS[productType];
    setDesign((prev) => ({
      ...createInitialDesign(productType),
      showBleedGuides: prev.showBleedGuides,
      content: {
        ...preset.content,
        logoUrl: prev.content.logoUrl,
      },
    }));
  };

  const handleStartCreateFromHome = (productType: ProductType = 'flyer') => {
    handleSelectProduct(productType);
    setStep('editor');
  };

  const handleUpdateContent = (patch: Partial<FlyerContent>) => {
    setDesign((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        ...patch,
      },
    }));
  };

  const handleGenerateLayout = () => {
    if (isGenerating) return;
    setIsGenerating(true);

    if (generateTimerRef.current !== null) {
      window.clearTimeout(generateTimerRef.current);
    }

    generateTimerRef.current = window.setTimeout(() => {
      setDesign((prev) => {
        const nextVariant = ((prev.variant % 3) + 1) as LayoutVariant;
        return { ...prev, variant: nextVariant };
      });
      setIsGenerating(false);
    }, 1200);
  };

  const handleGoToStep = (nextStep: Step) => {
    if (nextStep === 'order_sent' && step !== 'order_sent') {
      setOrderNumber((prev) => prev + 1);
    }
    setStep(nextStep);
  };

  const handleNewLayout = () => {
    setDesign((prev) => {
      if (prev.content.logoUrl) {
        URL.revokeObjectURL(prev.content.logoUrl);
      }
      return createInitialDesign('flyer');
    });
    setOrderConfig(DEFAULT_ORDER_CONFIG);
    setStep('editor');
  };

  const handleDownloadPdf = async () => {
    if (!exportCanvasRef.current || isExportingPdf) return;
    setIsExportingPdf(true);
    setPdfNotice(null);

    try {
      const dims = getDimensionsMm(
        design.productType,
        design.format,
        design.useCardStandardSize,
        design.orientation
      );
      const safeBrand = (design.content.brandName || 'printai')
        .toLowerCase()
        .replace(/[^a-zа-яё0-9_-]+/gi, '-')
        .replace(/^-+|-+$/g, '');

      await exportLayoutToPdf({
        element: exportCanvasRef.current,
        widthMm: dims.widthMm,
        heightMm: dims.heightMm,
        fileName: `printai-${safeBrand || 'layout'}-${dims.widthMm}x${dims.heightMm}mm.pdf`,
      });
      setPdfNotice('PDF-макет сохранён на устройство');
      window.setTimeout(() => setPdfNotice(null), 3500);
    } catch (err) {
      console.error('PDF export error:', err);
      setPdfNotice('Не удалось сформировать PDF. Попробуйте ещё раз.');
      window.setTimeout(() => setPdfNotice(null), 4000);
    } finally {
      setIsExportingPdf(false);
    }
  };

  if (step === 'home') {
    return <Home onStartCreate={handleStartCreateFromHome} />;
  }

  return (
    <div className="min-h-screen h-screen flex flex-col bg-[#F4F6FA] text-[#0F172A]">
      <Header
        step={step}
        productType={design.productType}
        onSelectProduct={handleSelectProduct}
        onGoToStep={handleGoToStep}
      />

      {step === 'editor' && (
        <FlyerEditor
          design={design}
          isGenerating={isGenerating}
          onUpdateDesign={setDesign}
          onUpdateContent={handleUpdateContent}
          onGenerateLayout={handleGenerateLayout}
        />
      )}

      {step === 'checker' && (
        <FlyerChecker
          design={design}
          orderConfig={orderConfig}
          isExportingPdf={isExportingPdf}
          onUpdateOrderConfig={(patch) =>
            setOrderConfig((prev) => ({ ...prev, ...patch }))
          }
          onDownloadPdf={handleDownloadPdf}
        />
      )}

      {step === 'order_sent' && (
        <OrderSent
          orderNumber={orderNumber}
          design={design}
          orderConfig={orderConfig}
          isExportingPdf={isExportingPdf}
          onDownloadPdf={handleDownloadPdf}
          onNewLayout={handleNewLayout}
        />
      )}

      {/* Offscreen clean print canvas used for reliable PDF export across Steps 2 and 3 */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          pointerEvents: 'none',
        }}
      >
        <FlyerCanvas
          design={{ ...design, showBleedGuides: false }}
          canvasRef={exportCanvasRef}
          showSafeZoneOnly={false}
          isGenerating={false}
          maxWidth={560}
          maxHeight={680}
        />
      </div>

      {/* Subtle status toast */}
      {pdfNotice && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#0F172A] text-white text-[13px] font-medium px-4 py-2.5 shadow-lg border border-slate-700">
          {pdfNotice}
        </div>
      )}
    </div>
  );
}

export default App;
