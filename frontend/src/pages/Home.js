import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MarketplaceSelector } from '@/components/MarketplaceSelector';
import { InputForm } from '@/components/InputForm';
import { ResultsDashboard } from '@/components/ResultsDashboard';
import { CostBreakdownChart } from '@/components/CostBreakdownChart';
import { ExportButtons } from '@/components/ExportButtons';
import { FAQSection } from '@/components/FAQSection';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { calculateSellingPrice, parseShareURL } from '@/utils/calculator';
import { MARKETPLACE_DEFAULTS } from '@/utils/marketplaceDefaults';
import { Calculator, Zap } from 'lucide-react';

const STORAGE_KEY = 'pricecalc_inputs';
const STORAGE_MARKETPLACE = 'pricecalc_marketplace';
const STORAGE_CURRENCY = 'pricecalc_currency';

function getDefaultInputs(marketplace) {
  const defaults = MARKETPLACE_DEFAULTS[marketplace] || MARKETPLACE_DEFAULTS.amazon;
  return {
    productCost: 0,
    shippingCost: defaults.shippingCost,
    packagingCost: defaults.packagingCost,
    advertisingCost: defaults.advertisingCost,
    commission: defaults.commission,
    gstRate: defaults.gstRate,
    returnPercentage: defaults.returnPercentage,
    paymentGatewayFee: defaults.paymentGatewayFee,
    fixedCharges: defaults.fixedCharges,
    targetProfit: 0,
    useProfitPercentage: false,
    profitPercentage: 0,
    gstInclusive: true,
    includeReturnShipping: false,
  };
}

export default function Home() {
  const [searchParams] = useSearchParams();

  // Initialize state from URL params > localStorage > defaults
  const [marketplace, setMarketplace] = useState(() => {
    const urlMp = searchParams.get('marketplace');
    if (urlMp && MARKETPLACE_DEFAULTS[urlMp]) return urlMp;
    const saved = localStorage.getItem(STORAGE_MARKETPLACE);
    if (saved && MARKETPLACE_DEFAULTS[saved]) return saved;
    return 'amazon';
  });

  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem(STORAGE_CURRENCY) || 'INR';
  });

  const [inputs, setInputs] = useState(() => {
    // Check URL params first
    const urlParams = parseShareURL(searchParams);
    if (Object.keys(urlParams).length > 2) {
      return { ...getDefaultInputs(marketplace), ...urlParams };
    }
    // Then localStorage
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return { ...getDefaultInputs(marketplace), ...JSON.parse(saved) };
      } catch { /* ignore */ }
    }
    return getDefaultInputs(marketplace);
  });

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inputs));
  }, [inputs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_MARKETPLACE, marketplace);
  }, [marketplace]);

  useEffect(() => {
    localStorage.setItem(STORAGE_CURRENCY, currency);
  }, [currency]);

  // When marketplace changes, load defaults for fee fields only
  const handleMarketplaceChange = useCallback((mp) => {
    setMarketplace(mp);
    const defaults = MARKETPLACE_DEFAULTS[mp];
    setInputs(prev => ({
      ...prev,
      commission: defaults.commission,
      gstRate: defaults.gstRate,
      returnPercentage: defaults.returnPercentage,
      paymentGatewayFee: defaults.paymentGatewayFee,
      fixedCharges: defaults.fixedCharges,
      shippingCost: defaults.shippingCost,
      packagingCost: defaults.packagingCost,
    }));
  }, []);

  const handleReset = useCallback(() => {
    setInputs(getDefaultInputs(marketplace));
  }, [marketplace]);

  // Real-time calculation
  const results = useMemo(() => calculateSellingPrice(inputs), [inputs]);

  return (
    <div className="min-h-screen">
      {/* Top banner ad */}
      <AdPlaceholder id="ad-header" format="horizontal" className="max-w-7xl mx-auto mt-4 px-4 md:px-6 min-h-[90px]" />

      {/* Hero Section */}
      <section className="pt-8 pb-4 px-4 md:px-6" data-testid="hero-section">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900 rounded-full mb-4">
            <Zap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-medium text-blue-700 dark:text-blue-300">Free tool for Indian e-commerce sellers</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-foreground mb-3">
            Seller
            <span className="text-blue-600 dark:text-blue-400">Price</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-2 leading-relaxed">
            Price Smarter. Earn Better.
          </p>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Calculate the ideal selling price for Amazon, Flipkart & Meesho. Account for commissions, GST, returns, and all marketplace fees.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="px-4 md:px-6 pb-12" data-testid="calculator-section">
        <div className="max-w-7xl mx-auto">
          {/* Marketplace Selector */}
          <div className="max-w-md mx-auto mb-8">
            <MarketplaceSelector selected={marketplace} onSelect={handleMarketplaceChange} />
          </div>

          {/* Main layout: Inputs left, Results right */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
            {/* Left - Inputs */}
            <div className="lg:col-span-2 space-y-4">
              <InputForm
                inputs={inputs}
                setInputs={setInputs}
                onReset={handleReset}
                currency={currency}
                setCurrency={setCurrency}
              />
            </div>

            {/* Right - Results + Chart + Export */}
            <div className="lg:col-span-3 space-y-4">
              {/* Export buttons */}
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-heading font-semibold text-foreground flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-blue-600" />
                  Results
                </h2>
                <ExportButtons
                  results={results}
                  inputs={inputs}
                  marketplace={marketplace}
                  currency={currency}
                />
              </div>

              <ResultsDashboard results={results} currency={currency} />

              {/* In-content ad */}
              <AdPlaceholder id="ad-in-content" format="fluid" className="min-h-[120px]" />

              {/* Chart */}
              {results && results.costBreakdown && results.costBreakdown.length > 0 && (
                <CostBreakdownChart data={results.costBreakdown} />
              )}
            </div>
          </div>

          {/* Sidebar ad on wide screens */}
          <div className="hidden xl:block fixed right-4 top-1/2 -translate-y-1/2 w-[160px]">
            <AdPlaceholder id="ad-sidebar" format="vertical" className="min-h-[600px] w-[160px]" />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 md:px-6 pb-12" data-testid="faq-wrapper">
        <div className="max-w-4xl mx-auto">
          <FAQSection />
        </div>
      </section>
    </div>
  );
}
