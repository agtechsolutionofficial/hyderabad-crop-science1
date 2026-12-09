import { motion, useReducedMotion } from 'framer-motion';
import Img from './Img';
import useParallax from '../hooks/useParallax';

// variant: 'bottom' (title bottom-left), 'center' (centered), 'split' (title left, note right)
export default function PageHero({ image, alt, title, text, variant = 'bottom', note, height = 'min-h-[70vh]' }) {
  const ref = useParallax(8);
  const reduce = useReducedMotion();
  const words = title.split(' ');
  return (
    <section className={`relative flex ${height} items-end overflow-hidden bg-emerald-900 text-ivory ${variant === 'center' ? 'items-center' : ''}`}>
      <div className="absolute inset-0 -top-[10%] h-[120%]"><div ref={ref} className="h-full"><Img src={image} alt={alt} eager className="h-full w-full" /></div></div>
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-900 via-emerald-900/55 to-emerald-900/30" />
      <div className={`container-x relative pb-16 pt-44 ${variant === 'center' ? 'text-center' : ''} ${variant === 'split' ? 'grid items-end gap-10 lg:grid-cols-[1.6fr_1fr]' : ''}`}>
        <div className={variant === 'center' ? 'mx-auto max-w-4xl' : 'max-w-4xl'}>
          <span className={`mb-6 block h-px w-16 bg-gold ${variant === 'center' ? 'mx-auto' : ''}`} />
          <h1 className="text-5xl leading-[0.98] sm:text-6xl lg:text-8xl" aria-label={title}>
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pr-[0.25em] align-bottom">
                <motion.span className="inline-block" initial={reduce ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          {text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">{text}</p>}
        </div>
        {variant === 'split' && note && <p className="border-l border-gold pl-6 text-sm leading-relaxed text-ivory/75">{note}</p>}
      </div>
    </section>
  );
}
