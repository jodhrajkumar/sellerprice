import { Link } from 'react-router-dom';
import { Calculator } from 'lucide-react';
import { AdPlaceholder } from './AdPlaceholder';

export function Footer() {
  return (
    <footer data-testid="footer" className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 bg-blue-700 dark:bg-blue-600 rounded-lg flex items-center justify-center">
                <Calculator className="w-4 h-4 text-white" strokeWidth={2} />
              </div>
              <span className="font-heading font-bold text-foreground">
                Seller<span className="text-blue-600 dark:text-blue-400">Price</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Free calculator for Amazon, Flipkart & Meesho sellers to find the ideal selling price and maximize profit. Price Smarter. Earn Better.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-foreground mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Calculator</Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About Us</Link>
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</Link>
            </div>
          </div>

          {/* Supported */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-foreground mb-3">Supported Marketplaces</h4>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">Amazon India</span>
              <span className="text-sm text-muted-foreground">Flipkart</span>
              <span className="text-sm text-muted-foreground">Meesho</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            {new Date().getFullYear()} SellerPrice. Free to use. No login required.
          </p>
          <p className="text-xs text-muted-foreground">
            Results are indicative. Verify with your marketplace dashboard.
          </p>
        </div>
      </div>

      {/* Footer ad slot */}
      <div id="ad-slot-footer" data-testid="ad-slot-footer" className="max-w-7xl mx-auto px-4 pb-6">
        <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-lg h-[90px] flex items-center justify-center text-xs text-muted-foreground">
          <span className="opacity-40">Ad Space - Footer Banner</span>
        </div>
      </div>
    </footer>
  );
}
