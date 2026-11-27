import React from 'react';
import { Loader2 } from 'lucide-react';
import { buildPaletteFromCustomColors, getDimensionsMm } from '../data/presets';
import type { PrintDesignState } from '../types/printai';

interface FlyerCanvasProps {
  design: PrintDesignState;
  canvasRef?: React.RefObject<HTMLDivElement | null>;
  showSafeZoneOnly?: boolean;
  isGenerating?: boolean;
  maxWidth?: number;
  maxHeight?: number;
}

function getFontStack(fontName: string): string {
  switch (fontName) {
    case 'Montserrat':
      return '"Montserrat", sans-serif';
    case 'Playfair Display':
      return '"Playfair Display", serif';
    case 'Oswald':
      return '"Oswald", sans-serif';
    default:
      return '"Inter", sans-serif';
  }
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const FlyerCanvas: React.FC<FlyerCanvasProps> = ({
  design,
  canvasRef,
  showSafeZoneOnly = false,
  isGenerating = false,
  maxWidth = 420,
  maxHeight = 560,
}) => {
  const palette = buildPaletteFromCustomColors(design.customColors);

  const { widthMm, heightMm } = getDimensionsMm(
    design.productType,
    design.format,
    design.useCardStandardSize,
    design.orientation
  );

  // Fit canvas proportionally within maxWidth x maxHeight
  const aspect = widthMm / heightMm;
  let renderWidth = maxWidth;
  let renderHeight = renderWidth / aspect;

  if (renderHeight > maxHeight) {
    renderHeight = maxHeight;
    renderWidth = renderHeight * aspect;
  }

  const isHorizontal = design.orientation === 'horizontal';
  const isCompactCard = design.productType === 'card' && design.useCardStandardSize;
  const scaleFactor = Math.min(renderWidth / 380, renderHeight / 420);
  const fs = (px: number) => `${Math.max(9, Math.round(px * (isCompactCard ? 0.88 : Math.max(0.78, Math.min(1.12, scaleFactor)))))}px`;

  const headlineFont = getFontStack(design.content.headlineFont);
  const bodyFont = getFontStack(design.content.bodyFont);

  const contactsLine = [design.content.address, design.content.phone]
    .filter((v) => v.trim().length > 0)
    .join(' • ');

  const showGuides = design.showBleedGuides || showSafeZoneOnly;

  const renderBrandHeader = (textColor: string, centered = false) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: centered ? 'center' : 'flex-start',
        gap: '8px',
        zIndex: 2,
      }}
    >
      {design.content.logoUrl && (
        <img
          src={design.content.logoUrl}
          alt="Logo"
          style={{
            height: isCompactCard ? '22px' : '28px',
            width: 'auto',
            maxWidth: '72px',
            objectFit: 'contain',
            borderRadius: '4px',
          }}
        />
      )}
      <span
        style={{
          fontFamily: bodyFont,
          fontSize: isCompactCard ? '10px' : '11px',
          fontWeight: 700,
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          color: textColor,
        }}
      >
        {design.content.brandName || 'НАЗВАНИЕ БРЕНДА'}
      </span>
    </div>
  );

  const renderVariant1 = () => (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: palette.bgDark,
        color: palette.textOnDark,
        padding: isCompactCard ? '20px 24px' : '28px 28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* Decorative geometric circles on the right */}
      <div
        style={{
          position: 'absolute',
          right: isHorizontal ? '-6%' : '-22%',
          top: isHorizontal ? '10%' : '30%',
          width: isHorizontal ? '210px' : '240px',
          height: isHorizontal ? '210px' : '240px',
          borderRadius: '9999px',
          backgroundColor: palette.primary,
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: isHorizontal ? '6%' : '-2%',
          top: isHorizontal ? '24%' : '42%',
          width: isHorizontal ? '115px' : '125px',
          height: isHorizontal ? '115px' : '125px',
          borderRadius: '9999px',
          backgroundColor: palette.secondary,
          opacity: 0.72,
          zIndex: 1,
        }}
      />

      {/* Top brand */}
      {renderBrandHeader(palette.textOnDark, false)}

      {/* Middle Headline */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: isHorizontal ? '66%' : '82%',
          marginTop: 'auto',
          marginBottom: 'auto',
          paddingTop: isCompactCard ? '6px' : '16px',
          paddingBottom: isCompactCard ? '6px' : '16px',
        }}
      >
        <div
          style={{
            fontFamily: headlineFont,
            fontSize: isCompactCard
              ? '22px'
              : isHorizontal
                ? '28px'
                : design.content.headline.length > 28
                  ? '26px'
                  : '32px',
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            color: palette.textOnDark,
            wordBreak: 'break-word',
          }}
        >
          {design.content.headline || 'Добавьте главный заголовок'}
        </div>
      </div>

      {/* Bottom Offer + Contacts */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: isCompactCard ? '8px' : '12px',
        }}
      >
        {design.content.subtitle && (
          <div
            style={{
              fontFamily: bodyFont,
              backgroundColor: palette.secondary,
              color: palette.badgeText,
              fontSize: isCompactCard ? '11px' : '13px',
              fontWeight: 700,
              padding: isCompactCard ? '5px 11px' : '8px 14px',
              borderRadius: '6px',
              lineHeight: 1.25,
              maxWidth: '92%',
            }}
          >
            {design.content.subtitle}
          </div>
        )}

        <div
          style={{
            fontFamily: bodyFont,
            fontSize: isCompactCard ? '10px' : '11px',
            fontWeight: 400,
            color: hexToRgba(palette.textOnDark, 0.85),
            lineHeight: 1.4,
          }}
        >
          {contactsLine && <div>{contactsLine}</div>}
          {design.content.email && (
            <div style={{ opacity: 0.82 }}>{design.content.email}</div>
          )}
        </div>
      </div>
    </div>
  );

  const renderVariant2 = () => (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: palette.bgLight,
        color: palette.textOnLight,
        padding: isCompactCard ? '20px 26px' : '30px 28px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* Decorative soft circular accents */}
      <div
        style={{
          position: 'absolute',
          left: '-55px',
          top: '-55px',
          width: '160px',
          height: '160px',
          borderRadius: '9999px',
          border: `16px solid ${hexToRgba(palette.primary, 0.14)}`,
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: '-45px',
          bottom: '-45px',
          width: '170px',
          height: '170px',
          borderRadius: '9999px',
          backgroundColor: hexToRgba(palette.secondary, 0.4),
          zIndex: 1,
        }}
      />

      {/* Top brand */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {renderBrandHeader(palette.bgDark, true)}
      </div>

      {/* Centered headline + offer pill */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: isCompactCard ? '10px' : '16px',
          maxWidth: '90%',
          marginTop: 'auto',
          marginBottom: 'auto',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '3px',
            backgroundColor: palette.primary,
            borderRadius: '9999px',
          }}
        />
        <div
          style={{
            fontFamily: headlineFont,
            fontSize: isCompactCard
              ? '21px'
              : isHorizontal
                ? '26px'
                : design.content.headline.length > 28
                  ? '24px'
                  : '30px',
            fontWeight: 700,
            lineHeight: 1.15,
            color: palette.bgDark,
            wordBreak: 'break-word',
          }}
        >
          {design.content.headline || 'Добавьте главный заголовок'}
        </div>

        {design.content.subtitle && (
          <div
            style={{
              fontFamily: bodyFont,
              backgroundColor: palette.primary,
              color: '#FFFFFF',
              fontSize: isCompactCard ? '11px' : '13px',
              fontWeight: 600,
              padding: isCompactCard ? '6px 14px' : '9px 18px',
              borderRadius: '9999px',
              lineHeight: 1.3,
              maxWidth: '100%',
            }}
          >
            {design.content.subtitle}
          </div>
        )}
      </div>

      {/* Bottom centered contacts */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          paddingTop: '10px',
          borderTop: `1px solid ${hexToRgba(palette.bgDark, 0.14)}`,
          fontFamily: bodyFont,
          fontSize: isCompactCard ? '10px' : '11px',
          color: hexToRgba(palette.textOnLight, 0.8),
          lineHeight: 1.45,
        }}
      >
        {contactsLine && <div style={{ fontWeight: 600 }}>{contactsLine}</div>}
        {design.content.email && <div>{design.content.email}</div>}
      </div>
    </div>
  );

  const renderVariant3 = () => (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: isHorizontal ? 'row' : 'column',
        overflow: 'hidden',
        boxSizing: 'border-box',
        backgroundColor: palette.bgLight,
      }}
    >
      {/* Top / Left Dark Colored Block */}
      <div
        style={{
          position: 'relative',
          flex: isHorizontal ? '1 1 54%' : '0 0 58%',
          backgroundColor: palette.bgDark,
          color: palette.textOnDark,
          padding: isCompactCard ? '18px 20px' : '26px 26px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        {/* Accent corner ribbon */}
        <div
          style={{
            position: 'absolute',
            right: '-28px',
            top: '-28px',
            width: '96px',
            height: '96px',
            borderRadius: '9999px',
            backgroundColor: palette.primary,
            zIndex: 1,
          }}
        />

        {renderBrandHeader(palette.textOnDark, false)}

        <div style={{ position: 'relative', zIndex: 2, marginTop: 'auto' }}>
          <div
            style={{
              display: 'inline-block',
              height: '4px',
              width: '36px',
              backgroundColor: palette.primary,
              marginBottom: '10px',
              borderRadius: '2px',
            }}
          />
          <div
            style={{
              fontFamily: headlineFont,
              fontSize: isCompactCard
                ? '19px'
                : isHorizontal
                  ? '24px'
                  : design.content.headline.length > 28
                    ? '24px'
                    : '29px',
              fontWeight: 700,
              lineHeight: 1.13,
              color: palette.textOnDark,
              wordBreak: 'break-word',
            }}
          >
            {design.content.headline || 'Добавьте главный заголовок'}
          </div>
        </div>
      </div>

      {/* Bottom / Right Light Info Block */}
      <div
        style={{
          position: 'relative',
          flex: isHorizontal ? '1 1 46%' : '1 1 42%',
          backgroundColor: palette.bgLight,
          color: palette.textOnLight,
          padding: isCompactCard ? '18px 20px' : '22px 26px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          borderTop: isHorizontal ? 'none' : `4px solid ${palette.primary}`,
          borderLeft: isHorizontal ? `4px solid ${palette.primary}` : 'none',
        }}
      >
        {/* Offer highlight */}
        <div
          style={{
            borderLeft: `3px solid ${palette.primary}`,
            paddingLeft: '12px',
          }}
        >
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: isCompactCard ? '10px' : '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: palette.primary,
              marginBottom: '4px',
            }}
          >
            Специальное предложение
          </div>
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: isCompactCard ? '12px' : '14px',
              fontWeight: 700,
              lineHeight: 1.3,
              color: palette.textOnLight,
            }}
          >
            {design.content.subtitle || 'Добавьте описание акции или услуги'}
          </div>
        </div>

        {/* Bottom structured contacts */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            fontFamily: bodyFont,
            fontSize: isCompactCard ? '10px' : '11px',
            color: hexToRgba(palette.textOnLight, 0.85),
            paddingTop: '10px',
            borderTop: `1px solid ${hexToRgba(palette.textOnLight, 0.12)}`,
          }}
        >
          {design.content.address && (
            <div style={{ fontWeight: 600 }}>{design.content.address}</div>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {design.content.phone && <span>{design.content.phone}</span>}
            {design.content.email && (
              <span style={{ color: palette.primary, fontWeight: 600 }}>
                {design.content.email}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const safeBorderColor =
    design.variant === 2 ? 'rgba(15, 23, 42, 0.45)' : 'rgba(255, 255, 255, 0.65)';

  return (
    <div
      style={{
        position: 'relative',
        width: `${Math.round(renderWidth)}px`,
        height: `${Math.round(renderHeight)}px`,
        boxShadow: '0 10px 30px -10px rgba(15, 23, 42, 0.16)',
        borderRadius: '2px',
        overflow: 'hidden',
        backgroundColor: '#FFFFFF',
        flexShrink: 0,
        fontSize: fs(14),
      }}
    >
      {/* Exportable print surface */}
      <div
        ref={canvasRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
        }}
      >
        {design.variant === 1 && renderVariant1()}
        {design.variant === 2 && renderVariant2()}
        {design.variant === 3 && renderVariant3()}

        {/* Bleed & Safe-zone overlay (excluded from PDF export via data-export-ignore) */}
        {showGuides && (
          <div
            data-export-ignore="true"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 20,
            }}
          >
            {/* 3mm Bleed edge indicator */}
            {!showSafeZoneOnly && (
              <div
                style={{
                  position: 'absolute',
                  inset: '4px',
                  border: '1px solid rgba(239, 68, 68, 0.75)',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: '2px',
                    right: '4px',
                    backgroundColor: 'rgba(239, 68, 68, 0.9)',
                    color: '#FFFFFF',
                    fontSize: '9px',
                    fontWeight: 600,
                    padding: '1px 5px',
                    borderRadius: '3px',
                  }}
                >
                  Вылеты 3 мм
                </span>
              </div>
            )}

            {/* 5mm Safe-zone dashed border */}
            <div
              style={{
                position: 'absolute',
                inset: '12px',
                border: `1px dashed ${safeBorderColor}`,
              }}
            >
              {!showSafeZoneOnly && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: '2px',
                    right: '4px',
                    backgroundColor: 'rgba(15, 23, 42, 0.72)',
                    color: '#FFFFFF',
                    fontSize: '9px',
                    fontWeight: 500,
                    padding: '1px 5px',
                    borderRadius: '3px',
                  }}
                >
                  Безопасная зона 5 мм
                </span>
              )}
            </div>
          </div>
        )}

        {/* AI generation loading overlay (excluded from PDF) */}
        {isGenerating && (
          <div
            data-export-ignore="true"
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.72)',
              backdropFilter: 'blur(3px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              color: '#FFFFFF',
              zIndex: 30,
              padding: '20px',
              textAlign: 'center',
            }}
          >
            <Loader2 className="h-7 w-7 animate-spin text-[#93B4FF]" />
            <span
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: '13px',
                fontWeight: 500,
              }}
            >
              Нейросеть собирает композицию...
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
