import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import ProductCard from '../components/ProductCard';
import ProductFilter from '../components/ProductFilter';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { products } from '../data/products';
import { img } from '../data/images';

export default function Products() {
  useDocumentTitle('Products');
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'all';
  const query = params.get('q') || '';
  const update = (k, v) => {
    const next = new URLSearchParams(params);
    if (!v || v === 'all') next.delete(k); else next.set(k, v);
    setParams(next, { replace: true });
  };
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => (category === 'all' || p.category === category) &&
      (!q || [p.name, p.short, p.formulation, ...p.crops, ...p.targets].join(' ').toLowerCase().includes(q)));
  }, [category, query]);

  return (
    <>
      <PageHero variant="bottom" height="min-h-[60vh]" image={img.greenhouse} alt="Greenhouse with healthy plants" title="Product catalogue" text="Browse by category or search by crop, pest or product name. Entries are sample data until the final range is added." />
      <section className="py-16 lg:py-24">
        <div className="container-x">
          <ProductFilter category={category} onCategory={(v) => update('category', v)} query={query} onQuery={(v) => update('q', v)} />
          <p className="mt-8 text-sm text-charcoal/60" aria-live="polite">{list.length} product{list.length === 1 ? '' : 's'} found</p>
          <motion.ul layout className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p) => (
                <motion.li layout key={p.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.3 }}><ProductCard product={p} /></motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          {list.length === 0 && (
            <div className="mt-10 border border-dashed border-emerald/30 p-12 text-center">
              <p className="font-display text-3xl text-emerald">No products match your search</p>
              <p className="mt-2 text-charcoal/70">Try a different keyword or clear the category filter.</p>
              <button onClick={() => setParams({}, { replace: true })} className="mt-6 border border-emerald px-6 py-3 text-sm font-semibold text-emerald hover:bg-emerald hover:text-ivory">Clear filters</button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
