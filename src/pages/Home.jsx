import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FlaskConical, ShieldCheck, Factory, Wheat } from 'lucide-react';
import Img from '../components/Img';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import useParallax from '../hooks/useParallax';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { img } from '../data/images';
import { categories } from '../data/navigation';
import { products } from '../data/products';
import { gallery } from '../data/gallery';

const stats = [
  { v: '7', l: 'Product categories' },
  { v: '14', l: 'Demo formulations in the catalogue' },
  { v: '10+', l: 'Crop segments covered' },
  { v: 'Pan-India', l: 'Distributor enquiries open' },
];

export default function Home() {
  useDocumentTitle('');
  const reduce = useReducedMotion();
  const heroRef = useParallax(10);
  const lines = ['Cultivating Progress.', 'Empowering Agriculture.'];
  const catImages = [img.leaves, img.tractor, img.greenhouse, img.seedling, img.veg, img.field2, img.lab2];

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-emerald-900 text-ivory">
        <div className="absolute inset-0 -top-[10%] h-[120%]"><div ref={heroRef} className="h-full"><Img src={img.heroField} alt="Green crop field stretching to the horizon at sunrise" eager className="h-full w-full" /></div></div>
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900 via-emerald-900/50 to-emerald-900/40" />
        <div className="container-x relative grid items-end gap-10 pb-20 pt-48 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <span className="mb-7 block h-px w-20 bg-gold" />
            <h1 className="text-5xl leading-[0.95] sm:text-7xl lg:text-[7.5rem]" aria-label="Cultivating Progress. Empowering Agriculture.">
              {lines.map((line, li) => (
                <span key={li} className="block overflow-hidden pb-2">
                  <motion.span className="block" initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.3 + li * 0.2, ease: [0.22, 1, 0.36, 1] }}>{line}</motion.span>
                </span>
              ))}
            </h1>
            <motion.p initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }} className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/85">
              Hyderabad Crop Science brings crop protection and plant nutrition solutions to farmers, backed by careful research and disciplined manufacturing.
            </motion.p>
            <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }} className="mt-10 flex flex-wrap gap-4">
              <Button to="/products">Explore products <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></Button>
              <Button to="/contact" variant="outline">Talk to our team</Button>
            </motion.div>
          </div>
          <motion.aside initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }} className="hidden border-l border-gold pl-6 text-sm leading-relaxed text-ivory/75 lg:block">
            From seed-stage nutrition to harvest-stage protection, our range is organised around what a farmer needs at each point of the crop cycle.
          </motion.aside>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 lg:py-36">
        <div className="container-x grid items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
          <Reveal className="relative">
            <Img src={img.farmer} alt="Farmer inspecting healthy crops" className="aspect-[4/5] w-full lg:w-[85%]" />
            <Img src={img.lab} alt="Researcher working in a laboratory" className="absolute -bottom-10 right-0 hidden aspect-square w-[48%] border-8 border-ivory lg:block" />
          </Reveal>
          <div>
            <SectionHeading title="Science that stays close to the field" />
            <Reveal delay={0.1} className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-charcoal/80">
              <p>Hyderabad Crop Science Pvt. Ltd. exists to help farmers protect yield and improve crop health with dependable, well-documented inputs.</p>
              <p>Every product in our range starts with a simple question: will it make the farmer's season easier? That question guides what we develop, how we make it, and how we explain it.</p>
              <Link to="/about" className="inline-flex items-center gap-2 border-b border-gold pb-1 font-semibold text-emerald">Read our story <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-emerald py-16 text-ivory">
        <dl className="container-x grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08} className="border-l border-gold/40 pl-6">
              <dd className="font-display text-5xl text-gold lg:text-6xl">{s.v}</dd>
              <dt className="mt-2 text-sm text-ivory/75">{s.l}</dt>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Categories */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading title="Solutions for every stage of the crop" text="Seven product families, one consistent standard of documentation and support." />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {categories.map((c, i) => (
              <li key={c.slug} className={i === 0 ? 'lg:col-span-6' : i === 1 ? 'lg:col-span-6' : i < 5 ? 'lg:col-span-4' : 'lg:col-span-6'}>
                <Link to={`/products?category=${c.slug}`} className="group relative block aspect-[16/10] overflow-hidden bg-emerald lg:aspect-auto lg:h-80">
                  <Img src={catImages[i]} alt={`${c.label} category`} className="absolute inset-0" imgClassName="transition-transform duration-1000 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 to-emerald-900/10" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-ivory">
                    <span className="font-display text-3xl">{c.label}</span>
                    <ArrowRight className="text-gold transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-ivory-200 py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title="Featured products" text="A selection from the catalogue. Sample entries are shown until the final range is published." />
            <Button to="/products" variant="outlineDark">View full catalogue</Button>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[products[0], products[4], products[6], products[10]].map((p, i) => (<Reveal key={p.id} delay={i * 0.08}><ProductCard product={p} /></Reveal>))}
          </div>
        </div>
      </section>

      {/* Research & quality */}
      <section className="relative overflow-hidden bg-emerald-900 py-24 text-ivory lg:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading light title="Research and quality, built into every batch" text="Good agronomy needs good chemistry and careful checks. Our work in the laboratory is meant to make the field result more predictable." />
            <ul className="mt-12 space-y-8">
              {[[FlaskConical, 'Research and development', 'Formulation work, compatibility studies and field feedback shape each product.'], [ShieldCheck, 'Quality assurance', 'Documented checks from raw material intake to packed product.']].map(([Icon, t, d]) => (
                <Reveal key={t} as="li" className="flex gap-5"><Icon className="mt-1 shrink-0 text-gold" size={28} strokeWidth={1.4} /><div><h3 className="text-2xl">{t}</h3><p className="mt-1 text-ivory/70">{d}</p></div></Reveal>
              ))}
            </ul>
          </div>
          <Reveal><Img src={img.lab2} alt="Laboratory research equipment" className="aspect-[4/5] w-full lg:ml-auto lg:w-[90%]" /></Reveal>
        </div>
      </section>

      {/* Manufacturing */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1"><Img src={img.factory} alt="Manufacturing facility" className="aspect-[4/3] w-full" /></Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading title="Manufacturing with discipline" text="Process control, safe handling and consistent packing are the basics we do not compromise on." />
            <Reveal delay={0.1} className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {['Liquid formulations', 'Powder and granule lines', 'Batch traceability', 'Safe storage and handling', 'In-process quality checks', 'Packaging for multiple pack sizes'].map((c) => (
                <p key={c} className="flex items-center gap-3 border-b border-emerald/15 pb-3"><Factory size={16} className="text-gold-600" />{c}</p>
              ))}
            </Reveal>
            <p className="mt-6 text-sm text-charcoal/60">Capabilities listed are indicative and should be confirmed against the actual facility before publishing.</p>
          </div>
        </div>
      </section>

      {/* Farmer story */}
      <section className="relative flex min-h-[80vh] items-center overflow-hidden text-ivory">
        <Img src={img.wheat} alt="Golden wheat field ready for harvest" className="absolute inset-0" />
        <div className="absolute inset-0 bg-emerald-900/70" />
        <div className="container-x relative py-24">
          <Wheat className="mb-6 text-gold" size={36} strokeWidth={1.3} />
          <Reveal><p className="max-w-4xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">A good input is one the farmer trusts enough to use again next season.</p></Reveal>
          <Reveal delay={0.15}><p className="mt-8 max-w-xl text-lg text-ivory/80">That trust is earned through clear labels, honest guidance and products that perform as described.</p></Reveal>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title="From field to laboratory" />
            <Button to="/gallery" variant="outlineDark">Open gallery</Button>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[gallery[0], gallery[1], gallery[2], gallery[4]].map((g, i) => (
              <Reveal key={g.id} delay={i * 0.06} className={i % 2 ? 'lg:mt-12' : ''}><Link to="/gallery"><Img src={g.src.replace(/w=\d+/, 'w=800')} alt={g.alt} className="aspect-[3/4] w-full" imgClassName="transition-transform duration-700 hover:scale-105" /></Link></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald py-24 text-center text-ivory">
        <div className="container-x">
          <Reveal><h2 className="mx-auto max-w-3xl text-4xl leading-tight sm:text-6xl">Let us grow with your business</h2></Reveal>
          <Reveal delay={0.1}><p className="mx-auto mt-6 max-w-xl text-lg text-ivory/75">Looking for crop solutions or a distribution partnership? Send us an enquiry.</p></Reveal>
          <div className="mt-10 flex flex-wrap justify-center gap-4"><Button to="/contact">Contact us</Button><Button to="/products" variant="outline">Browse products</Button></div>
        </div>
      </section>
    </>
  );
}
