import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, AlertTriangle, IndianRupee, Target, BarChart3, ArrowDownRight, ShieldCheck, Receipt, Tags, CreditCard, RefreshCw } from 'lucide-react';
import { CURRENCY_SYMBOLS } from '@/utils/marketplaceDefaults';

function MetricCard({ label, value, icon: Icon, type = 'neutral', prefix = '', suffix = '', testId }) {
  const colorMap = {
    profit: 'text-emerald-600 dark:text-emerald-400',
    loss: 'text-red-500 dark:text-red-400',
    neutral: 'text-foreground',
    highlight: 'text-blue-600 dark:text-blue-400',
  };
  const bgMap = {
    profit: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800',
    loss: 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800',
    neutral: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800',
    highlight: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800',
  };
  const iconBgMap = {
    profit: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400',
    loss: 'bg-red-100 dark:bg-red-900/50 text-red-500 dark:text-red-400',
    neutral: 'bg-slate-100 dark:bg-slate-800 text-muted-foreground',
    highlight: 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400',
  };

  return (
    <Card data-testid={testId} className={`${bgMap[type]} shadow-sm transition-all hover:shadow-md`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
          <div className={`w-7 h-7 rounded-md flex items-center justify-center ${iconBgMap[type]}`}>
            <Icon className="w-3.5 h-3.5" strokeWidth={2} />
          </div>
        </div>
        <p className={`text-xl md:text-2xl font-mono font-bold tracking-tight ${colorMap[type]}`}>
          {prefix}{typeof value === 'number' ? value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : value}{suffix}
        </p>
      </CardContent>
    </Card>
  );
}

export function ResultsDashboard({ results, currency }) {
  const sym = CURRENCY_SYMBOLS[currency] || '\u20B9';

  if (!results || results.requiredSellingPrice === 0) {
    return (
      <div data-testid="results-empty" className="flex items-center justify-center h-64 text-center">
        <div>
          <BarChart3 className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">Enter your costs and target profit to see results</p>
        </div>
      </div>
    );
  }

  const isProfitable = results.adjustedProfit >= 0;

  return (
    <div data-testid="results-dashboard" className="space-y-4">
      {/* Error state */}
      {results.error && (
        <div data-testid="results-error" className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-xl">
          <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-700 dark:text-red-300">{results.message}</p>
        </div>
      )}

      {/* Status badge */}
      {!results.error && (
        <div className="flex items-center gap-2">
          <Badge
            data-testid="profit-status-badge"
            className={`text-xs font-medium px-3 py-1 ${
              isProfitable
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300 hover:bg-emerald-100'
                : 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 hover:bg-red-100'
            }`}
          >
            {isProfitable ? (
              <><TrendingUp className="w-3 h-3 mr-1" /> Profitable</>
            ) : (
              <><TrendingDown className="w-3 h-3 mr-1" /> Loss</>
            )}
          </Badge>
          <span className="text-xs text-muted-foreground">after returns & deductions</span>
        </div>
      )}

      {/* Main metrics grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <MetricCard
          label="Required Selling Price"
          value={results.requiredSellingPrice}
          prefix={sym}
          icon={Target}
          type="highlight"
          testId="metric-selling-price"
        />
        <MetricCard
          label="Customer Final Price"
          value={results.customerFinalPrice}
          prefix={sym}
          icon={IndianRupee}
          type="highlight"
          testId="metric-final-price"
        />
        <MetricCard
          label="Net Profit"
          value={results.adjustedProfit}
          prefix={sym}
          icon={isProfitable ? TrendingUp : TrendingDown}
          type={isProfitable ? 'profit' : 'loss'}
          testId="metric-net-profit"
        />
        <MetricCard
          label="Effective Margin"
          value={results.effectiveMargin}
          suffix="%"
          icon={BarChart3}
          type={results.effectiveMargin > 0 ? 'profit' : 'loss'}
          testId="metric-margin"
        />
      </div>

      {/* Detailed breakdown */}
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
        <CardContent className="p-4">
          <h4 className="text-sm font-heading font-semibold mb-3 text-foreground">Detailed Breakdown</h4>
          <div className="space-y-2">
            <DetailRow label="Break-Even Price" value={`${sym}${results.breakEvenPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`} icon={ShieldCheck} />
            <DetailRow label="GST Amount" value={`${sym}${results.gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`} icon={Receipt} />
            <DetailRow label="Commission" value={`${sym}${results.commissionAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`} icon={Tags} />
            <DetailRow label="Gateway Fee" value={`${sym}${results.gatewayAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`} icon={CreditCard} />
            <DetailRow label="Total Deductions" value={`${sym}${results.totalDeductions.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`} icon={ArrowDownRight} isHighlight />
            <div className="border-t border-slate-200 dark:border-slate-700 my-2" />
            <DetailRow label="Return Loss" value={`${sym}${results.returnLoss.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`} icon={RefreshCw} isDanger={results.returnLoss > 0} />
            <DetailRow
              label="Adjusted Profit"
              value={`${sym}${results.adjustedProfit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
              icon={isProfitable ? TrendingUp : TrendingDown}
              isSuccess={isProfitable}
              isDanger={!isProfitable}
              isBold
            />
          </div>
        </CardContent>
      </Card>

      {/* Warning if loss */}
      {!isProfitable && !results.error && (
        <div data-testid="loss-warning" className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl">
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-800 dark:text-amber-300">This configuration results in a loss</p>
            <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">Try increasing the selling price, reducing costs, or lowering the return percentage.</p>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({ label, value, icon: Icon, isHighlight, isSuccess, isDanger, isBold }) {
  const { Receipt, Tags, CreditCard, RefreshCw } = require('lucide-react');
  return (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-2">
        {Icon && <Icon className={`w-3.5 h-3.5 ${isSuccess ? 'text-emerald-500' : isDanger ? 'text-red-500' : 'text-muted-foreground'}`} strokeWidth={2} />}
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <span className={`text-sm font-mono ${isBold ? 'font-bold' : 'font-medium'} ${
        isSuccess ? 'text-emerald-600 dark:text-emerald-400' :
        isDanger ? 'text-red-500 dark:text-red-400' :
        isHighlight ? 'text-blue-600 dark:text-blue-400 font-semibold' :
        'text-foreground'
      }`}>
        {value}
      </span>
    </div>
  );
}
