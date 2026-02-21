/**
 * Core calculation engine for e-commerce selling price
 */
export function calculateSellingPrice(inputs) {
  const {
    productCost = 0,
    shippingCost = 0,
    packagingCost = 0,
    advertisingCost = 0,
    commission = 0,
    gstRate = 0,
    returnPercentage = 0,
    paymentGatewayFee = 0,
    fixedCharges = 0,
    targetProfit = 0,
    useProfitPercentage = false,
    profitPercentage = 0,
    gstInclusive = true,
    includeReturnShipping = false,
  } = inputs;

  // Total direct costs
  const totalCosts = productCost + shippingCost + packagingCost + advertisingCost + fixedCharges;

  // Convert percentages to decimals
  const commissionRate = commission / 100;
  const returnRate = returnPercentage / 100;
  const gatewayRate = paymentGatewayFee / 100;
  const gstDecimal = gstRate / 100;

  // Denominator for SP calculation
  const deductionRate = commissionRate + gatewayRate + returnRate;
  const denominator = 1 - deductionRate;

  // Prevent division by zero or negative
  if (denominator <= 0) {
    return {
      error: true,
      message: 'Total deduction percentages exceed 100%. Please reduce commission, return, or gateway fees.',
      breakEvenPrice: 0,
      requiredSellingPrice: 0,
      customerFinalPrice: 0,
      netProfit: 0,
      effectiveMargin: 0,
      returnLoss: 0,
      adjustedProfit: 0,
      gstAmount: 0,
      totalDeductions: 0,
      commissionAmount: 0,
      gatewayAmount: 0,
      costBreakdown: [],
    };
  }

  // Break-even price (no profit)
  const breakEvenPrice = totalCosts / denominator;

  // Required selling price
  let requiredSP;
  if (useProfitPercentage && profitPercentage > 0) {
    // When using profit percentage: SP = TotalCosts / (1 - deductionRate - profitRate)
    const profitRate = profitPercentage / 100;
    const profitDenom = 1 - deductionRate - profitRate;
    if (profitDenom <= 0) {
      return {
        error: true,
        message: 'Profit percentage too high with current deductions. Please reduce target profit or fees.',
        breakEvenPrice: roundTo(breakEvenPrice),
        requiredSellingPrice: 0,
        customerFinalPrice: 0,
        netProfit: 0,
        effectiveMargin: 0,
        returnLoss: 0,
        adjustedProfit: 0,
        gstAmount: 0,
        totalDeductions: 0,
        commissionAmount: 0,
        gatewayAmount: 0,
        costBreakdown: [],
      };
    }
    requiredSP = totalCosts / profitDenom;
  } else {
    requiredSP = (totalCosts + targetProfit) / denominator;
  }

  // Commission and gateway amounts
  const commissionAmount = requiredSP * commissionRate;
  const gatewayAmount = requiredSP * gatewayRate;

  // GST calculation
  let gstAmount, customerFinalPrice, netRevenueAfterGST;
  if (gstInclusive) {
    // GST is included in the selling price
    gstAmount = requiredSP - (requiredSP / (1 + gstDecimal));
    customerFinalPrice = requiredSP;
    netRevenueAfterGST = requiredSP - gstAmount;
  } else {
    // GST is added on top
    gstAmount = requiredSP * gstDecimal;
    customerFinalPrice = requiredSP + gstAmount;
    netRevenueAfterGST = requiredSP;
  }

  // Total deductions
  const totalDeductions = commissionAmount + gatewayAmount + fixedCharges;

  // Net profit (before returns)
  const netProfit = netRevenueAfterGST - totalCosts - commissionAmount - gatewayAmount;

  // Return loss calculation
  const returnShippingLoss = includeReturnShipping ? shippingCost : 0;
  const returnLoss = returnRate * (requiredSP + returnShippingLoss);

  // Adjusted profit after returns
  const adjustedProfit = netProfit - returnLoss;

  // Effective margin
  const effectiveMargin = requiredSP > 0 ? (adjustedProfit / requiredSP) * 100 : 0;

  // Cost breakdown for chart
  const costBreakdown = [
    { name: 'Product Cost', value: roundTo(productCost), color: '#1E40AF' },
    { name: 'Shipping', value: roundTo(shippingCost), color: '#3B82F6' },
    { name: 'Packaging', value: roundTo(packagingCost), color: '#60A5FA' },
    { name: 'Advertising', value: roundTo(advertisingCost), color: '#93C5FD' },
    { name: 'Commission', value: roundTo(commissionAmount), color: '#F59E0B' },
    { name: 'Gateway Fee', value: roundTo(gatewayAmount), color: '#EF4444' },
    { name: 'Fixed Charges', value: roundTo(fixedCharges), color: '#8B5CF6' },
    { name: 'GST', value: roundTo(gstAmount), color: '#10B981' },
    { name: 'Net Profit', value: roundTo(Math.max(0, adjustedProfit)), color: '#059669' },
  ].filter(item => item.value > 0);

  return {
    error: false,
    message: '',
    breakEvenPrice: roundTo(breakEvenPrice),
    requiredSellingPrice: roundTo(requiredSP),
    customerFinalPrice: roundTo(customerFinalPrice),
    netProfit: roundTo(netProfit),
    effectiveMargin: roundTo(effectiveMargin),
    returnLoss: roundTo(returnLoss),
    adjustedProfit: roundTo(adjustedProfit),
    gstAmount: roundTo(gstAmount),
    totalDeductions: roundTo(totalDeductions),
    commissionAmount: roundTo(commissionAmount),
    gatewayAmount: roundTo(gatewayAmount),
    netRevenueAfterGST: roundTo(netRevenueAfterGST),
    totalCosts: roundTo(totalCosts),
    costBreakdown,
  };
}

function roundTo(num, decimals = 2) {
  return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

/**
 * Generate share URL with encoded parameters
 */
export function generateShareURL(inputs) {
  const params = new URLSearchParams();
  Object.entries(inputs).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '' && value !== 0 && value !== false) {
      params.set(key, String(value));
    }
  });
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

/**
 * Parse share URL parameters back to inputs
 */
export function parseShareURL(searchParams) {
  const parsed = {};
  const numberFields = [
    'productCost', 'shippingCost', 'packagingCost', 'advertisingCost',
    'commission', 'gstRate', 'returnPercentage', 'paymentGatewayFee',
    'fixedCharges', 'targetProfit', 'profitPercentage'
  ];
  const booleanFields = ['useProfitPercentage', 'gstInclusive', 'includeReturnShipping'];

  for (const [key, value] of searchParams.entries()) {
    if (numberFields.includes(key)) {
      parsed[key] = parseFloat(value) || 0;
    } else if (booleanFields.includes(key)) {
      parsed[key] = value === 'true';
    } else {
      parsed[key] = value;
    }
  }
  return parsed;
}
