import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Info } from 'lucide-react';
import Img from '../components/Img';
import Button from '../components/Button';
import ProductCard, { catLabel } from '../components/ProductCard';
import NotFound from './NotFound';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { getProduct, products } from '../data/products';

const Block = ({ title, children }) => (<section className="border-t border-gold/50 py-8"><h2 className="mb-4 text-3xl text-emerald">{title}</h2>{children}</section>);
const Chips = ({ items }) => (<ul className="flex flex-wrap gap-2">{items.map((i) => (<li key={i} className="border border-emerald/25 bg-white px-4 py-2 text-sm">{i}</li>))}</ul>);

export default function ProductDetails() {
  const { slug } = useParams();
  const p = getProduct(slug);
  useDocumentTitle(p ? p.name : 'Product not found');
  if (!p) return <NotFound />;
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).concat(products.filter((x) => x.category !== p.category)).slice(0, 3);
  return (
    <div className="pt-32 lg:pt-40">
      <div className="container-x">
        <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:text-gold-600"><ArrowLeft size={16} /> Back to catalogue</Link>
        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Img src={p.image} alt={`${p.name} product visual`} eager className="aspect-[4/5] w-full" />
          </div>
          <div>
            <Link to={`/products?category=${p.category}`} className="bg-emerald px-3 py-1.5 text-xs text-ivory">{catLabel(p.category)}</Link>
            <h1 className="mt-5 text-5xl leading-none text-emerald sm:text-7xl">{p.name}</h1>
            <p className="mt-5 text-lg leading-relaxed text-charcoal/75">{p.short}</p>
            <div className="mt-6 flex gap-3 border border-gold/60 bg-gold/10 p-4 text-sm"><Info size={18} className="mt-0.5 shrink-0 text-gold-600" /><p>Sample product entry. Details below are placeholders and not approved label information.</p></div>
            <div className="mt-8">
              <Block title="Specifications"><dl className="divide-y divide-emerald/10">{Object.entries(p.specs).map(([k, v]) => (<div key={k} className="grid grid-cols-[1fr_1.4fr] gap-4 py-3 text-sm"><dt className="text-charcoal/60">{k}</dt><dd className="font-medium">{v}</dd></div>))}</dl></Block>
              <Block title="Composition and formulation"><p className="text-charcoal/80">{p.composition}</p><p className="mt-2 text-charcoal/80">Formulation: {p.formulation}</p></Block>
              <Block title="Recommended crops"><Chips items={p.crops} /></Block>
              <Block title="Target pests, diseases or applications"><ul className="space-y-2">{p.targets.map((t) => (<li key={t} className="flex gap-2"><Check size={18} className="mt-0.5 text-gold-600" />{t}</li>))}</ul></Block>
              <Block title="Usage information"><p className="text-charcoal/80">{p.usage}</p></Block>
              <Block title="Packaging"><Chips items={p.packaging} /></Block>
            </div>
            <div className="mt-6 flex flex-wrap gap-4"><Button to="/contact" variant="emerald">Enquire about this product</Button><Button to="/products" variant="outlineDark">Back to catalogue</Button></div>
          </div>
        </div>
      </div>
      <section className="mt-24 bg-ivory-200 py-20">
        <div className="container-x"><h2 className="mb-10 text-4xl text-emerald sm:text-5xl">Related products</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => (<ProductCard key={r.id} product={r} />))}</div></div>
      </section>
    </div>
  );
}
