import Reveal from './Reveal';
export default function SectionHeading({ title, text, light = false, align = 'left', className = '' }) {
  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
      <span className={`mb-5 block h-px w-14 bg-gold ${align === 'center' ? 'mx-auto' : ''}`} />
      <h2 className={`text-4xl leading-[1.05] sm:text-5xl lg:text-6xl ${light ? 'text-ivory' : 'text-emerald'}`}>{title}</h2>
      {text && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-ivory/75' : 'text-charcoal/75'}`}>{text}</p>}
    </Reveal>
  );
}
