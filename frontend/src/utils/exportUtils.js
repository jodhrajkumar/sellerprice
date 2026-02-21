import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';

/**
 * Export results as PDF
 */
export function exportPDF(results, inputs, marketplace, currency) {
  const doc = new jsPDF();
  const sym = currency;

  // Title
  doc.setFontSize(20);
  doc.setTextColor(30, 64, 175);
  doc.text('SellerPrice - Selling Price Calculator', 14, 22);

  doc.setFontSize(11);
  doc.setTextColor(100);
  doc.text(`Marketplace: ${marketplace} | Generated: ${new Date().toLocaleDateString('en-IN')}`, 14, 30);

  // Input Summary
  doc.setFontSize(14);
  doc.setTextColor(30, 64, 175);
  doc.text('Input Summary', 14, 42);

  doc.autoTable({
    startY: 46,
    head: [['Parameter', 'Value']],
    body: [
      ['Product Cost', `${sym}${inputs.productCost}`],
      ['Shipping Cost', `${sym}${inputs.shippingCost}`],
      ['Packaging Cost', `${sym}${inputs.packagingCost}`],
      ['Advertising Cost', `${sym}${inputs.advertisingCost}`],
      ['Commission', `${inputs.commission}%`],
      ['GST Rate', `${inputs.gstRate}%`],
      ['Return %', `${inputs.returnPercentage}%`],
      ['Gateway Fee', `${inputs.paymentGatewayFee}%`],
      ['Fixed Charges', `${sym}${inputs.fixedCharges}`],
      ['Target Profit', inputs.useProfitPercentage ? `${inputs.profitPercentage}%` : `${sym}${inputs.targetProfit}`],
    ],
    theme: 'striped',
    headStyles: { fillColor: [30, 64, 175] },
  });

  // Results
  const finalY = doc.lastAutoTable.finalY + 10;
  doc.setFontSize(14);
  doc.setTextColor(30, 64, 175);
  doc.text('Calculation Results', 14, finalY);

  doc.autoTable({
    startY: finalY + 4,
    head: [['Metric', 'Value']],
    body: [
      ['Break-Even Price', `${sym}${results.breakEvenPrice}`],
      ['Required Selling Price', `${sym}${results.requiredSellingPrice}`],
      ['Customer Final Price (incl. GST)', `${sym}${results.customerFinalPrice}`],
      ['GST Amount', `${sym}${results.gstAmount}`],
      ['Commission Amount', `${sym}${results.commissionAmount}`],
      ['Gateway Fee Amount', `${sym}${results.gatewayAmount}`],
      ['Total Deductions', `${sym}${results.totalDeductions}`],
      ['Net Profit (before returns)', `${sym}${results.netProfit}`],
      ['Return Loss', `${sym}${results.returnLoss}`],
      ['Adjusted Profit (after returns)', `${sym}${results.adjustedProfit}`],
      ['Effective Margin', `${results.effectiveMargin}%`],
    ],
    theme: 'striped',
    headStyles: { fillColor: [30, 64, 175] },
    didParseCell: function(data) {
      if (data.section === 'body' && data.row.index === 9) {
        if (results.adjustedProfit < 0) {
          data.cell.styles.textColor = [239, 68, 68];
          data.cell.styles.fontStyle = 'bold';
        } else {
          data.cell.styles.textColor = [16, 185, 129];
          data.cell.styles.fontStyle = 'bold';
        }
      }
    }
  });

  doc.save(`selling-price-${marketplace.toLowerCase()}-${Date.now()}.pdf`);
}

/**
 * Export results as Excel
 */
export function exportExcel(results, inputs, marketplace, currency) {
  const sym = currency;

  const inputData = [
    ['Parameter', 'Value'],
    ['Marketplace', marketplace],
    ['Product Cost', `${sym}${inputs.productCost}`],
    ['Shipping Cost', `${sym}${inputs.shippingCost}`],
    ['Packaging Cost', `${sym}${inputs.packagingCost}`],
    ['Advertising Cost', `${sym}${inputs.advertisingCost}`],
    ['Commission', `${inputs.commission}%`],
    ['GST Rate', `${inputs.gstRate}%`],
    ['Return %', `${inputs.returnPercentage}%`],
    ['Gateway Fee', `${inputs.paymentGatewayFee}%`],
    ['Fixed Charges', `${sym}${inputs.fixedCharges}`],
    ['Target Profit', inputs.useProfitPercentage ? `${inputs.profitPercentage}%` : `${sym}${inputs.targetProfit}`],
  ];

  const resultData = [
    ['Metric', 'Value'],
    ['Break-Even Price', results.breakEvenPrice],
    ['Required Selling Price', results.requiredSellingPrice],
    ['Customer Final Price', results.customerFinalPrice],
    ['GST Amount', results.gstAmount],
    ['Commission Amount', results.commissionAmount],
    ['Gateway Fee Amount', results.gatewayAmount],
    ['Total Deductions', results.totalDeductions],
    ['Net Profit', results.netProfit],
    ['Return Loss', results.returnLoss],
    ['Adjusted Profit', results.adjustedProfit],
    ['Effective Margin %', results.effectiveMargin],
  ];

  const wb = XLSX.utils.book_new();
  const wsInputs = XLSX.utils.aoa_to_sheet(inputData);
  const wsResults = XLSX.utils.aoa_to_sheet(resultData);

  XLSX.utils.book_append_sheet(wb, wsInputs, 'Inputs');
  XLSX.utils.book_append_sheet(wb, wsResults, 'Results');

  XLSX.writeFile(wb, `selling-price-${marketplace.toLowerCase()}-${Date.now()}.xlsx`);
}

/**
 * Copy results to clipboard
 */
export async function copyResults(results, inputs, marketplace, currency) {
  const sym = currency;
  const text = `E-Commerce Selling Price Calculator - ${marketplace}
═══════════════════════════════════════
Inputs:
  Product Cost: ${sym}${inputs.productCost}
  Shipping: ${sym}${inputs.shippingCost}
  Packaging: ${sym}${inputs.packagingCost}
  Advertising: ${sym}${inputs.advertisingCost}
  Commission: ${inputs.commission}%
  GST: ${inputs.gstRate}%
  Returns: ${inputs.returnPercentage}%
  Gateway Fee: ${inputs.paymentGatewayFee}%
  Fixed Charges: ${sym}${inputs.fixedCharges}

Results:
  Break-Even Price: ${sym}${results.breakEvenPrice}
  Required Selling Price: ${sym}${results.requiredSellingPrice}
  Customer Final Price: ${sym}${results.customerFinalPrice}
  Net Profit: ${sym}${results.netProfit}
  Adjusted Profit (after returns): ${sym}${results.adjustedProfit}
  Effective Margin: ${results.effectiveMargin}%
`;
  await navigator.clipboard.writeText(text);
}
