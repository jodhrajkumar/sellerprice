import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingCart, Store, Package } from 'lucide-react';

const marketplaces = [
  { id: 'amazon', label: 'Amazon', icon: ShoppingCart, color: 'text-orange-500' },
  { id: 'flipkart', label: 'Flipkart', icon: Store, color: 'text-blue-500' },
  { id: 'meesho', label: 'Meesho', icon: Package, color: 'text-pink-500' },
];

export function MarketplaceSelector({ selected, onSelect }) {
  return (
    <div data-testid="marketplace-selector">
      <Tabs value={selected} onValueChange={onSelect} className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-12 bg-slate-100 dark:bg-slate-800/50 p-1 rounded-xl">
          {marketplaces.map(mp => {
            const Icon = mp.icon;
            return (
              <TabsTrigger
                key={mp.id}
                value={mp.id}
                data-testid={`marketplace-tab-${mp.id}`}
                className="flex items-center gap-2 rounded-lg text-sm font-medium data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm transition-all"
              >
                <Icon className={`w-4 h-4 ${selected === mp.id ? mp.color : 'text-muted-foreground'}`} strokeWidth={2} />
                <span className="hidden sm:inline">{mp.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>
    </div>
  );
}
