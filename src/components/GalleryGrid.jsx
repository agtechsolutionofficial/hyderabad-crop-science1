import { motion } from 'framer-motion';
import Img from './Img';
// CSS-columns masonry: 1 col on mobile, 2 on tablet, 3 on desktop.
export default function GalleryGrid({ items, onOpen }) {
  return (
    <motion.ul layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {items.map((it, i) => (
        <motion.li layout key={it.id} className="mb-4 break-inside-avoid">
          <button onClick={() => onOpen(i)} className="group relative block w-full overflow-hidden text-left" aria-label={`Open image: ${it.alt}`}>
            <Img src={it.src.replace(/w=\d+/, 'w=900')} alt={it.alt} className={`w-full ${it.ratio}`} imgClassName="transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-emerald-900/80 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="text-sm text-ivory">{it.category}</span>
            </span>
            <span className="absolute inset-3 border border-gold/0 transition-colors duration-500 group-hover:border-gold/70" />
          </button>
        </motion.li>
      ))}
    </motion.ul>
  );
}
