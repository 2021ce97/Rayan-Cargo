import JsBarcode from 'jsbarcode';

export function barcodeImage(value: string): string {
  const canvas = document.createElement('canvas');
  JsBarcode(canvas, value, {
    format: 'CODE128',
    displayValue: false,
    width: 3,
    height: 80,
    margin: 0,
    marginLeft: 30,
    marginRight: 30,
  });
  return canvas.toDataURL('image/png');
}

export function parcelTrackingUrl(cn: string): string {
  const url = new URL('/', window.location.origin);
  url.searchParams.set('track', cn);
  return url.href;
}
