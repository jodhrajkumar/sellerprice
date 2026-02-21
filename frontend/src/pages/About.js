import { Card, CardContent } from '@/components/ui/card';
import { Calculator, Target, Shield, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: Calculator,
    title: 'Precise Calculations',
    desc: 'Accounts for commissions, GST, returns, shipping, advertising, and all marketplace-specific fees.',
  },
  {
    icon: Target,
    title: 'Multi-Marketplace',
    desc: 'Pre-configured defaults for Amazon India, Flipkart, and Meesho with editable fee structures.',
  },
  {
    icon: Shield,
    title: 'Return Loss Simulation',
    desc: 'Factor in return percentages and RTO costs to see the true impact on your bottom line.',
  },
  {
    icon: BarChart3,
    title: 'Export & Share',
    desc: 'Download results as PDF or Excel, copy to clipboard, or share via a link for collaboration.',
  },
];

export default function About() {
  return (
    <div className="min-h-screen py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-foreground mb-4">
            About <span className="text-blue-600 dark:text-blue-400">SellerPrice</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A free, no-signup-required tool built for Indian e-commerce sellers who want to maximize their profit margins across multiple marketplaces. Price Smarter. Earn Better.
          </p>
        </div>

        {/* Image */}
        <div className="rounded-2xl overflow-hidden mb-12 aspect-video relative">
          <img
            src="https://images.pexels.com/photos/5025483/pexels-photo-5025483.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="E-commerce Logistics"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="text-2xl font-heading font-bold text-white">
              Built for Indian Sellers
            </h2>
            <p className="text-sm text-white/80 mt-1">
              From product sourcing to final delivery, know your true margins.
            </p>
          </div>
        </div>

        {/* Story */}
        <div className="prose dark:prose-invert max-w-none mb-12">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Selling online in India is exciting, but pricing can be a maze. Between marketplace commissions, GST compliance, payment gateway fees, and the unpredictability of returns, many sellers end up underpricing their products - leading to razor-thin margins or even losses.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            PriceCalc.pro was built to solve this exact problem. We created a simple, powerful calculator that takes every cost into account and shows you the exact selling price needed to hit your profit targets.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Whether you sell on Amazon, Flipkart, or Meesho, our tool gives you clarity in seconds. No signup, no subscription - just instant, accurate results.
          </p>
        </div>

        {/* Features */}
        <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Card key={i} className="border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-200 dark:hover:border-blue-800 transition-all">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground text-sm mb-1">{f.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Second image */}
        <div className="rounded-2xl overflow-hidden mb-12">
          <img
            src="https://images.pexels.com/photos/16158536/pexels-photo-16158536.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Package Delivery"
            className="w-full h-64 object-cover"
            loading="lazy"
          />
        </div>

        {/* Contact */}
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">Get in Touch</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Have feedback, feature requests, or found a bug? We would love to hear from you.
            </p>
            <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
              contact@pricecalc.pro
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
