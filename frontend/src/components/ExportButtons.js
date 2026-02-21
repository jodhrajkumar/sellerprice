import { Button } from '@/components/ui/button';
import { FileDown, FileSpreadsheet, Copy, Share2, Check } from 'lucide-react';
import { exportPDF, exportExcel, copyResults } from '@/utils/exportUtils';
import { generateShareURL } from '@/utils/calculator';
import { CURRENCY_SYMBOLS } from '@/utils/marketplaceDefaults';
import { useState } from 'react';

export function ExportButtons({ results, inputs, marketplace, currency }) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const sym = CURRENCY_SYMBOLS[currency] || '\u20B9';
  const mpName = marketplace.charAt(0).toUpperCase() + marketplace.slice(1);

  const hasResults = results && results.requiredSellingPrice > 0 && !results.error;

  const handleCopy = async () => {
    if (!hasResults) return;
    await copyResults(results, inputs, mpName, sym);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (!hasResults) return;
    const url = generateShareURL({ ...inputs, marketplace });
    try {
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      // Fallback
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  return (
    <div data-testid="export-buttons" className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => hasResults && exportPDF(results, inputs, mpName, sym)}
        disabled={!hasResults}
        data-testid="export-pdf-btn"
        className="gap-1.5 h-9 text-xs font-medium border-slate-200 dark:border-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 dark:hover:bg-blue-950/30 dark:hover:text-blue-400 dark:hover:border-blue-800 transition-all"
      >
        <FileDown className="w-3.5 h-3.5" />
        PDF
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() => hasResults && exportExcel(results, inputs, mpName, sym)}
        disabled={!hasResults}
        data-testid="export-excel-btn"
        className="gap-1.5 h-9 text-xs font-medium border-slate-200 dark:border-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-400 dark:hover:border-emerald-800 transition-all"
      >
        <FileSpreadsheet className="w-3.5 h-3.5" />
        Excel
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={handleCopy}
        disabled={!hasResults}
        data-testid="copy-results-btn"
        className="gap-1.5 h-9 text-xs font-medium border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
        {copied ? 'Copied!' : 'Copy'}
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={handleShare}
        disabled={!hasResults}
        data-testid="share-results-btn"
        className="gap-1.5 h-9 text-xs font-medium border-slate-200 dark:border-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950/30 dark:hover:text-blue-400 transition-all"
      >
        {shared ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
        {shared ? 'Link Copied!' : 'Share'}
      </Button>
    </div>
  );
}
