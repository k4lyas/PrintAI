import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

export interface ExportPdfOptions {
  element: HTMLElement;
  widthMm: number;
  heightMm: number;
  fileName: string;
}

export async function exportLayoutToPdf({
  element,
  widthMm,
  heightMm,
  fileName,
}: ExportPdfOptions): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const filter = (node: HTMLElement) => {
    if (node instanceof HTMLElement && node.dataset.exportIgnore === 'true') {
      return false;
    }
    return true;
  };

  let dataUrl: string;
  try {
    dataUrl = await toPng(element, {
      pixelRatio: 3,
      cacheBust: true,
      filter,
    });
  } catch {
    dataUrl = await toPng(element, {
      pixelRatio: 3,
      skipFonts: true,
      filter,
    });
  }

  const isLandscape = widthMm > heightMm;
  const pdf = new jsPDF({
    orientation: isLandscape ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [widthMm, heightMm],
    compress: true,
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  pdf.addImage(dataUrl, 'PNG', 0, 0, pageWidth, pageHeight, undefined, 'FAST');
  pdf.save(fileName);
}
