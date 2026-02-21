import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'How does the selling price formula work?',
    a: 'The formula calculates your required selling price by dividing total costs plus desired profit by a factor that accounts for marketplace commission, payment gateway fees, and expected return percentage. This ensures your final selling price covers all deductions while meeting your profit target.',
  },
  {
    q: 'What is the difference between GST Inclusive and GST Exclusive?',
    a: 'GST Inclusive means the selling price already includes GST - the customer pays the displayed price. GST Exclusive means GST is added on top of the selling price, making the customer\'s final price higher. Most marketplaces in India use GST Inclusive pricing.',
  },
  {
    q: 'How are returns accounted for in the calculation?',
    a: 'The return percentage represents the estimated portion of orders that will be returned. The calculator computes the loss per return (including optional return shipping costs) and deducts this from your profit to give you the "Adjusted Profit after Returns" figure.',
  },
  {
    q: 'What are the default commission rates for each marketplace?',
    a: 'Default commission rates: Amazon India ~15%, Flipkart ~12%, Meesho ~0% (Meesho charges minimal commissions). These are averages and vary by product category. You can edit them to match your specific category.',
  },
  {
    q: 'What is the Break-Even Price?',
    a: 'The break-even price is the minimum selling price at which you\'d recover all costs without making any profit. Selling below this price means operating at a loss.',
  },
  {
    q: 'How accurate is this calculator?',
    a: 'This calculator provides a close estimate based on the inputs you provide. Actual marketplace fees may vary by category, product weight, seller tier, and promotional periods. Always verify with your marketplace seller dashboard for exact figures.',
  },
  {
    q: 'Can I save my calculations?',
    a: 'Yes! Your inputs are automatically saved in your browser\'s local storage. When you revisit the page, your last calculation will be restored. You can also share results via a link or export to PDF/Excel.',
  },
  {
    q: 'What does "Effective Margin %" mean?',
    a: 'Effective margin is your adjusted profit (after all deductions and returns) divided by the selling price, expressed as a percentage. It represents your true profit margin on each sale.',
  },
];

export function FAQSection() {
  return (
    <Card data-testid="faq-section" className="border-slate-200 dark:border-slate-800 shadow-sm">
      <CardHeader className="pb-2 pt-6 px-6">
        <CardTitle className="text-xl font-heading font-bold flex items-center gap-2.5">
          <HelpCircle className="w-5 h-5 text-blue-600" />
          Frequently Asked Questions
        </CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border-slate-200 dark:border-slate-800">
              <AccordionTrigger
                data-testid={`faq-trigger-${i}`}
                className="text-sm font-medium text-left hover:text-blue-600 dark:hover:text-blue-400 hover:no-underline py-4"
              >
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
