import { useMemo } from 'react';
import QRCode from 'qrcode';

interface QrCodeSvgProps {
  value: string;
  className?: string;
  title?: string;
}

export function QrCodeSvg({ value, className = 'w-16 h-16', title }: QrCodeSvgProps) {
  const { viewBoxSize, pathData } = useMemo(() => {
    const qr = QRCode.create(value, { errorCorrectionLevel: 'M' });
    const count = qr.modules.size;
    const margin = 2;
    const total = count + margin * 2;
    let d = '';

    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.modules.get(r, c)) {
          d += `M${c + margin},${r + margin}h1v1h-1z`;
        }
      }
    }

    return { viewBoxSize: total, pathData: d };
  }, [value]);

  return (
    <svg
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      className={className}
      role="img"
      aria-label={title ?? 'QR code for Eco-Flow features and benefits'}
      shapeRendering="crispEdges"
    >
      <rect width={viewBoxSize} height={viewBoxSize} fill="#ffffff" />
      <path d={pathData} fill="#05080c" />
    </svg>
  );
}
