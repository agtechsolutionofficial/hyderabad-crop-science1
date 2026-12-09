import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X, Sprout } from 'lucide-react';
import { navLinks, categories } from '../data/navigation';

const heroRoutes = ['/', '/about', '/products', '/gallery', '/contact'];

export function Logo({ light = true }) {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center border border-gold text-gold"><Sprout size={20} strokeWidth={1.5} /></span>
      <span className={`font-display leading-none ${light ? 'text-ivory' : 'text-emerald'}`}>
        <span className="block text-xl font-semibold tracking-wide">Hyderabad</span>
        <span className="block text-sm tracking-[0.2em] text-gold">Crop Science</span>
      </span>
    </span>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const onHero = heroRoutes.includes(pathname);
  const solid = scrolled || !onHero || open;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => { setOpen(false); setDd(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`overflow-hidden bg-gold text-emerald-900 transition-all duration-300 ${scrolled ? 'max-h-0' : 'max-h-10'}`}>
        <p className="container-x py-2 text-center text-xs font-medium sm:text-sm">
          Crop protection and nutrition solutions for Indian farmers. <Link to="/contact" className="underline underline-offset-4">Become a distributor</Link>
        </p>
      </div>
      <nav aria-label="Main" className={`transition-all duration-500 ${solid ? 'bg-emerald-900/95 shadow-lg backdrop-blur' : 'bg-transparent'}`}>
        <div className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}>
          <Link to="/" aria-label="Hyderabad Crop Science home"><Logo /></Link>
          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <li key={l.to} className="relative" onMouseEnter={() => l.dropdown && setDd(true)} onMouseLeave={() => l.dropdown && setDd(false)}>
                <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `group relative flex items-center gap-1 py-2 text-sm font-medium transition-colors ${isActive ? 'text-gold' : 'text-ivory hover:text-gold'}`}>
                  {({ isActive }) => (<>
                    {l.label}{l.dropdown && <ChevronDown size={14} />}
                    <span className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                  </>)}
                </NavLink>
                {l.dropdown && (
                  <AnimatePresence>
                    {dd && (
                      <motion.ul initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full w-72 -translate-x-1/2 border-t-2 border-gold bg-ivory py-3 shadow-2xl">
                        {categories.map((c) => (
                          <li key={c.slug}><Link to={`/products?category=${c.slug}`} className="block px-6 py-2.5 text-sm text-emerald transition-colors hover:bg-emerald hover:text-gold">{c.label}</Link></li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>
          <Link to="/contact" className="hidden border border-gold px-5 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-emerald-900 lg:inline-block">Enquire now</Link>
          <button className="text-ivory lg:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden lg:hidden">
              <ul className="container-x max-h-[75vh] space-y-1 overflow-y-auto pb-8 pt-2">
                {navLinks.map((l) => (
                  <li key={l.to}><NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `block border-b border-gold/20 py-4 font-display text-2xl ${isActive ? 'text-gold' : 'text-ivory'}`}>{l.label}</NavLink></li>
                ))}
                <li className="pt-4 text-sm text-ivory/60">Product categories</li>
                {categories.map((c) => (
                  <li key={c.slug}><Link to={`/products?category=${c.slug}`} className="block py-2 text-ivory/85">{c.label}</Link></li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
