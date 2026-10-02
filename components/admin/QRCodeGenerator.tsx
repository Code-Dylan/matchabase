'use client';

import { useEffect, useRef, useState } from 'react';
import { Download, Copy, QrCode } from 'lucide-react';

interface QRCodeGeneratorProps {
  matchaSlug: string;
  matchaName: string;
}

export function QRCodeGenerator({ matchaSlug, matchaName }: QRCodeGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const [baseUrl, setBaseUrl] = useState('');

  // ✅ Uses current domain. When you buy a short domain (e.g., mb.link),
  // you can hardcode it here so QR codes never change.
  const STABLE_BASE_URL = typeof window !== 'undefined'
    ? window.location.origin
    : '';

  const qrUrl = `${STABLE_BASE_URL}/q/${matchaSlug}`;

  useEffect(() => {
    setBaseUrl(STABLE_BASE_URL);
  }, [STABLE_BASE_URL]);

  useEffect(() => {
    if (!canvasRef.current || !baseUrl) return;

    const loadQRCode = async () => {
      const QRCode = (await import('qrcode')).default;

      QRCode.toCanvas(canvasRef.current, qrUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: '#1a2a1a',
          light: '#ffffff',
        },
      });
    };

    loadQRCode();
  }, [qrUrl, baseUrl]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `matchabase-qr-${matchaSlug}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(qrUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!baseUrl) return null;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
      <div className="flex items-center gap-2">
        <QrCode className="h-5 w-5 text-matcha-dark" />
        <h3 className="text-lg font-semibold text-matcha-dark">QR Code</h3>
      </div>

      <p className="text-sm text-gray-600">
        Print this QR code for <strong>{matchaName}</strong>. Customers scan it to view the Matchabase page.
      </p>

      <div className="flex justify-center p-4 bg-gray-50 rounded-xl">
        <canvas ref={canvasRef} className="rounded-lg" />
      </div>

      <div className="bg-gray-50 rounded-xl p-3 text-xs text-gray-500 break-all font-mono">
        {qrUrl}
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-matcha-dark text-white rounded-lg font-medium hover:bg-matcha-sage transition-colors text-sm"
        >
          <Download className="h-4 w-4" />
          Download PNG
        </button>
        <button
          onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors text-sm"
        >
          <Copy className="h-4 w-4" />
          {copied ? 'Copied!' : 'Copy URL'}
        </button>
      </div>
    </div>
  );
}
