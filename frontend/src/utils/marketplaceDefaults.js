// Marketplace default fee structures
export const MARKETPLACE_DEFAULTS = {
  amazon: {
    name: 'Amazon',
    commission: 15,
    gstRate: 18,
    returnPercentage: 5,
    paymentGatewayFee: 2,
    fixedCharges: 30,
    shippingCost: 60,
    packagingCost: 15,
    advertisingCost: 0,
  },
  flipkart: {
    name: 'Flipkart',
    commission: 12,
    gstRate: 18,
    returnPercentage: 8,
    paymentGatewayFee: 2,
    fixedCharges: 25,
    shippingCost: 50,
    packagingCost: 12,
    advertisingCost: 0,
  },
  meesho: {
    name: 'Meesho',
    commission: 0,
    gstRate: 5,
    returnPercentage: 10,
    paymentGatewayFee: 1.5,
    fixedCharges: 0,
    shippingCost: 40,
    packagingCost: 10,
    advertisingCost: 0,
  },
};

export const CURRENCY_SYMBOLS = {
  INR: '\u20B9',
  USD: '$',
  EUR: '\u20AC',
  GBP: '\u00A3',
};

export const FIELD_TOOLTIPS = {
  productCost: 'The total cost of purchasing or manufacturing one unit of the product.',
  shippingCost: 'Cost to ship the product from your warehouse to the marketplace fulfillment center or customer.',
  packagingCost: 'Cost of packaging materials like boxes, bubble wrap, labels, etc.',
  advertisingCost: 'Average advertising spend per unit (total ad spend / units sold).',
  commission: 'Percentage of selling price charged by the marketplace as commission.',
  gstRate: 'Goods and Services Tax rate applicable to your product category.',
  returnPercentage: 'Estimated percentage of orders that will be returned by customers.',
  paymentGatewayFee: 'Fee charged by payment processors for handling online transactions.',
  fixedCharges: 'Fixed per-order charges from the marketplace (closing fee, etc.).',
  targetProfit: 'Your desired profit amount per unit sold.',
  profitPercentage: 'Your desired profit as a percentage of selling price.',
  includeReturnShipping: 'Include the cost of return shipping when calculating return losses.',
  gstInclusive: 'Whether GST is included in the selling price or added on top.',
};
