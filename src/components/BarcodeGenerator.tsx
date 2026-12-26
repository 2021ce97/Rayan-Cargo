import React, { useMemo } from 'react';
import { barcodeImage } from '../lib/parcelLabels';

interface BarcodeProps {
  value: string;
  className?: string;
  showText?: boolean;
  displayValue?: boolean;
  height?: number;
  width?: number;
}

export const BarcodeGenerator: React.FC<BarcodeProps> = ({
  value,
  className = '',
  showText = true,
  height = 48
}) => {
  const image = useMemo(() => barcodeImage(value), [value]);
  return (
    <div className={className}>
      <img src={image} alt={value} className="mx-auto w-full max-w-[280px]" style={{ height }} />
      {showText && <div className="text-center font-mono text-xs">{value}</div>}
    </div>
  );
};
