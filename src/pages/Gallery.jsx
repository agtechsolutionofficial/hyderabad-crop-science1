import { useCallback, useMemo, useState } from 'react';
import PageHero from '../components/PageHero';
import GalleryGrid from '../components/GalleryGrid';
import Lightbox from '../components/Lightbox';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { gallery, galleryCategories } from '../data/gallery';
import { img } from '../data/images';

export default function Gallery() {
  useDocumentTitle('Gallery');
  const [cat, setCat] = useState('All');
  const [idx, setIdx] = useState(null);
  const items = useMemo(() => (cat === 'All' ? gallery : gallery.filter((g) => g.category === cat)), [cat]);
  const close = useCallback(() => setIdx(null), []);
  return (
    <>
      <PageHero variant="center" height="min-h-[65vh]" image={img.heroField} alt="Sunlit crop field" title="Gallery" text="Fields, laboratories, production and people." />
      <section className="py-16 lg:py-24">
        <div className="container-x">
          <div role="tablist" aria-label="Gallery categories" className="-mx-5 mb-12 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
            {['All', ...galleryCategories].map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`shrink-0 border px-5 py-2.5 text-sm transition-colors ${cat === c ? 'border-emerald bg-emerald text-ivory' : 'border-emerald/25 text-emerald hover:border-gold'}`}>{c}</button>
            ))}
          </div>
          <GalleryGrid items={items} onOpen={setIdx} />
        </div>
      </section>
      <Lightbox items={items} index={idx} onClose={close} onIndex={setIdx} />
    </>
  );
}
