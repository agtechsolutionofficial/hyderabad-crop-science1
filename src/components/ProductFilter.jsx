import { Search } from 'lucide-react';
import { categories } from '../data/navigation';
export default function ProductFilter({ category, onCategory, query, onQuery }) {
  const tabs = [{ slug: 'all', label: 'All products' }, ...categories];
  return (
    <div className="space-y-6">
      <div className="relative max-w-md">
        <label htmlFor="product-search" className="sr-only">Search products</label>
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald/60" />
        <input id="product-search" type="search" value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Search by name, crop or pest" className="input pl-11" />
      </div>
      <div role="tablist" aria-label="Product categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((t) => (
          <button key={t.slug} role="tab" aria-selected={category === t.slug} onClick={() => onCategory(t.slug)}
            className={`shrink-0 border px-5 py-2.5 text-sm transition-colors ${category === t.slug ? 'border-emerald bg-emerald text-ivory' : 'border-emerald/25 text-emerald hover:border-gold hover:text-gold-600'}`}>
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
