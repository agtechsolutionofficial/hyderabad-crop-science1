import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Img from './Img';
import { categories } from '../data/navigation';
export const catLabel = (slug) => categories.find((c) => c.slug === slug)?.label ?? slug;

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.slug}`} className="group block border border-emerald/15 bg-white transition-colors duration-300 hover:border-gold">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Img src={product.image} alt={`${product.name} product visual`} className="h-full w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-0 top-0 bg-emerald px-3 py-1.5 text-xs text-ivory">{catLabel(product.category)}</span>
      </div>
      <div className="p-6">
        <h3 className="text-2xl text-emerald">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal/70">{product.short}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 border-b border-gold pb-0.5 text-sm font-semibold text-emerald transition-all group-hover:gap-3">View details <ArrowUpRight size={16} /></span>
      </div>
    </Link>
  );
}
