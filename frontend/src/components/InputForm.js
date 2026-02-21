import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FIELD_TOOLTIPS, CURRENCY_SYMBOLS } from '@/utils/marketplaceDefaults';
import { HelpCircle, IndianRupee, RotateCcw, Percent, Package, Truck, Megaphone, Tags, Receipt, RefreshCw, CreditCard, Landmark, Target } from 'lucide-react';

function FieldWithTooltip({ label, tooltip, icon: Icon, children, htmlFor }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5">
        {Icon && <Icon className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={2} />}
        <Label htmlFor={htmlFor} className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</Label>
        <TooltipProvider delayDuration={200}>
          <Tooltip>
            <TooltipTrigger asChild>
              <button type="button" className="text-muted-foreground hover:text-foreground transition-colors" aria-label={`Info about ${label}`}>
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-[240px] text-xs">
              {tooltip}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      {children}
    </div>
  );
}

function NumberInput({ id, value, onChange, prefix, suffix, min = 0, step = 1, placeholder = '0' }) {
  return (
    <div className="relative">
      {prefix && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-mono">{prefix}</span>
      )}
      <Input
        id={id}
        data-testid={`input-${id}`}
        type="number"
        min={min}
        step={step}
        value={value || ''}
        onChange={e => onChange(parseFloat(e.target.value) || 0)}
        placeholder={placeholder}
        className={`h-10 font-mono text-sm ${prefix ? 'pl-7' : ''} ${suffix ? 'pr-8' : ''} bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
      />
      {suffix && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{suffix}</span>
      )}
    </div>
  );
}

export function InputForm({ inputs, setInputs, onReset, currency, setCurrency }) {
  const currencySymbol = CURRENCY_SYMBOLS[currency] || '\u20B9';

  const updateField = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-4" data-testid="input-form">
      {/* Cost Inputs */}
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
        <CardHeader className="pb-3 pt-5 px-5">
          <CardTitle className="text-base font-heading font-semibold flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-blue-600" />
            Cost Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5 space-y-3.5">
          <FieldWithTooltip label="Product Cost" tooltip={FIELD_TOOLTIPS.productCost} icon={Package} htmlFor="productCost">
            <NumberInput id="productCost" value={inputs.productCost} onChange={v => updateField('productCost', v)} prefix={currencySymbol} />
          </FieldWithTooltip>

          <FieldWithTooltip label="Shipping Cost" tooltip={FIELD_TOOLTIPS.shippingCost} icon={Truck} htmlFor="shippingCost">
            <NumberInput id="shippingCost" value={inputs.shippingCost} onChange={v => updateField('shippingCost', v)} prefix={currencySymbol} />
          </FieldWithTooltip>

          <FieldWithTooltip label="Packaging Cost" tooltip={FIELD_TOOLTIPS.packagingCost} icon={Package} htmlFor="packagingCost">
            <NumberInput id="packagingCost" value={inputs.packagingCost} onChange={v => updateField('packagingCost', v)} prefix={currencySymbol} />
          </FieldWithTooltip>

          <FieldWithTooltip label="Advertising Cost" tooltip={FIELD_TOOLTIPS.advertisingCost} icon={Megaphone} htmlFor="advertisingCost">
            <NumberInput id="advertisingCost" value={inputs.advertisingCost} onChange={v => updateField('advertisingCost', v)} prefix={currencySymbol} />
          </FieldWithTooltip>

          <FieldWithTooltip label="Fixed Marketplace Charges" tooltip={FIELD_TOOLTIPS.fixedCharges} icon={Landmark} htmlFor="fixedCharges">
            <NumberInput id="fixedCharges" value={inputs.fixedCharges} onChange={v => updateField('fixedCharges', v)} prefix={currencySymbol} />
          </FieldWithTooltip>
        </CardContent>
      </Card>

      {/* Fee Percentages */}
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
        <CardHeader className="pb-3 pt-5 px-5">
          <CardTitle className="text-base font-heading font-semibold flex items-center gap-2">
            <Percent className="w-4 h-4 text-blue-600" />
            Fee Structure
          </CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5 space-y-3.5">
          <FieldWithTooltip label="Commission" tooltip={FIELD_TOOLTIPS.commission} icon={Tags} htmlFor="commission">
            <NumberInput id="commission" value={inputs.commission} onChange={v => updateField('commission', v)} suffix="%" step={0.5} />
          </FieldWithTooltip>

          <FieldWithTooltip label="Payment Gateway Fee" tooltip={FIELD_TOOLTIPS.paymentGatewayFee} icon={CreditCard} htmlFor="paymentGatewayFee">
            <NumberInput id="paymentGatewayFee" value={inputs.paymentGatewayFee} onChange={v => updateField('paymentGatewayFee', v)} suffix="%" step={0.1} />
          </FieldWithTooltip>

          <FieldWithTooltip label="Return Percentage" tooltip={FIELD_TOOLTIPS.returnPercentage} icon={RefreshCw} htmlFor="returnPercentage">
            <NumberInput id="returnPercentage" value={inputs.returnPercentage} onChange={v => updateField('returnPercentage', v)} suffix="%" step={0.5} />
          </FieldWithTooltip>
        </CardContent>
      </Card>

      {/* GST & Profit */}
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
        <CardHeader className="pb-3 pt-5 px-5">
          <CardTitle className="text-base font-heading font-semibold flex items-center gap-2">
            <Receipt className="w-4 h-4 text-blue-600" />
            GST & Profit Target
          </CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5 space-y-3.5">
          <FieldWithTooltip label="GST Rate" tooltip={FIELD_TOOLTIPS.gstRate} icon={Receipt} htmlFor="gstRate">
            <NumberInput id="gstRate" value={inputs.gstRate} onChange={v => updateField('gstRate', v)} suffix="%" step={1} />
          </FieldWithTooltip>

          {/* GST Toggle */}
          <div className="flex items-center justify-between py-1">
            <div className="flex items-center gap-1.5">
              <Label className="text-sm text-slate-700 dark:text-slate-300">GST Inclusive</Label>
              <TooltipProvider delayDuration={200}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" className="text-muted-foreground hover:text-foreground" aria-label="GST info">
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-[240px] text-xs">{FIELD_TOOLTIPS.gstInclusive}</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <Switch
              data-testid="toggle-gst-inclusive"
              checked={inputs.gstInclusive}
              onCheckedChange={v => updateField('gstInclusive', v)}
              className="data-[state=checked]:bg-blue-600"
            />
          </div>

          {/* Include Return Shipping */}
          <div className="flex items-center justify-between py-1">
            <div className="flex items-center gap-1.5">
              <Label className="text-sm text-slate-700 dark:text-slate-300">Include Return Shipping</Label>
              <TooltipProvider delayDuration={200}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" className="text-muted-foreground hover:text-foreground" aria-label="Return shipping info">
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-[240px] text-xs">{FIELD_TOOLTIPS.includeReturnShipping}</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <Switch
              data-testid="toggle-return-shipping"
              checked={inputs.includeReturnShipping}
              onCheckedChange={v => updateField('includeReturnShipping', v)}
              className="data-[state=checked]:bg-blue-600"
            />
          </div>

          {/* Profit Mode Toggle */}
          <div className="flex items-center justify-between py-1">
            <Label className="text-sm text-slate-700 dark:text-slate-300">Use Profit %</Label>
            <Switch
              data-testid="toggle-profit-mode"
              checked={inputs.useProfitPercentage}
              onCheckedChange={v => updateField('useProfitPercentage', v)}
              className="data-[state=checked]:bg-blue-600"
            />
          </div>

          {inputs.useProfitPercentage ? (
            <FieldWithTooltip label="Profit Percentage" tooltip={FIELD_TOOLTIPS.profitPercentage} icon={Target} htmlFor="profitPercentage">
              <NumberInput id="profitPercentage" value={inputs.profitPercentage} onChange={v => updateField('profitPercentage', v)} suffix="%" step={1} />
            </FieldWithTooltip>
          ) : (
            <FieldWithTooltip label="Target Profit" tooltip={FIELD_TOOLTIPS.targetProfit} icon={Target} htmlFor="targetProfit">
              <NumberInput id="targetProfit" value={inputs.targetProfit} onChange={v => updateField('targetProfit', v)} prefix={currencySymbol} />
            </FieldWithTooltip>
          )}
        </CardContent>
      </Card>

      {/* Currency & Reset */}
      <div className="flex items-center gap-3">
        <Select value={currency} onValueChange={setCurrency}>
          <SelectTrigger data-testid="currency-selector" className="w-[120px] h-10 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="INR">INR (&#8377;)</SelectItem>
            <SelectItem value="USD">USD ($)</SelectItem>
            <SelectItem value="EUR">EUR (&euro;)</SelectItem>
            <SelectItem value="GBP">GBP (&pound;)</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          onClick={onReset}
          data-testid="reset-button"
          className="h-10 gap-2 border-slate-200 dark:border-slate-700 hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-950/20 dark:hover:text-red-400 dark:hover:border-red-800 transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      </div>
    </div>
  );
}
