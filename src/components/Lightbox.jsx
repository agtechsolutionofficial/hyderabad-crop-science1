import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ items, index, onClose, onIndex }) {
  const open = index !== null && index >= 0;
  const closeRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prevFocus?.focus?.(); };
  }, [open, index, items.length, onClose, onIndex]);

  const item = open ? items[index] : null;
  return (
    <AnimatePresence>
      {open && item && (
        <motion.div role="dialog" aria-modal="true" aria-label="Image viewer" className="fixed inset-0 z-[100] flex items-center justify-center bg-emerald-900/95 p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <button ref={closeRef} onClick={onClose} aria-label="Close" className="absolute right-4 top-4 p-2 text-ivory hover:text-gold"><X size={30} /></button>
          <button onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + items.length) % items.length); }} aria-label="Previous image" className="absolute left-2 top-1/2 -translate-y-1/2 p-3 text-ivory hover:text-gold sm:left-6"><ChevronLeft size={36} /></button>
          <button onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % items.length); }} aria-label="Next image" className="absolute right-2 top-1/2 -translate-y-1/2 p-3 text-ivory hover:text-gold sm:right-6"><ChevronRight size={36} /></button>
          <motion.figure key={item.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={item.src.replace(/w=\d+/, 'w=2000')} alt={item.alt} className="max-h-[80vh] w-auto max-w-full object-contain" />
            <figcaption className="mt-3 flex justify-between text-sm text-ivory/80"><span>{item.alt}</span><span>{index + 1} / {items.length}</span></figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
