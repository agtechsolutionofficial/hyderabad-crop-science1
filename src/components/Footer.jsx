import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Logo } from './Navbar';
import { navLinks, categories } from '../data/navigation';
import { company } from '../data/company';

export default function Footer() {
  const tbu = <span className="text-ivory/50">To be updated</span>;
  return (
    <footer className="bg-emerald-900 text-ivory/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Link to="/" aria-label="Home"><Logo /></Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">Hyderabad Crop Science Pvt. Ltd. develops and supplies crop protection and plant nutrition solutions that help farmers grow with confidence.</p>
          {company.socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {company.socials.map((s) => (<li key={s.label}><a href={s.url} target="_blank" rel="noreferrer" className="border border-gold/50 px-3 py-1.5 text-xs text-gold transition-colors hover:bg-gold hover:text-emerald-900">{s.label}</a></li>))}
            </ul>
          )}
        </div>
        <div>
          <h3 className="mb-5 text-xl text-gold">Explore</h3>
          <ul className="space-y-3 text-sm">{navLinks.map((l) => (<li key={l.to}><Link className="transition-colors hover:text-gold" to={l.to}>{l.label}</Link></li>))}</ul>
        </div>
        <div>
          <h3 className="mb-5 text-xl text-gold">Products</h3>
          <ul className="space-y-3 text-sm">{categories.map((c) => (<li key={c.slug}><Link className="transition-colors hover:text-gold" to={`/products?category=${c.slug}`}>{c.label}</Link></li>))}</ul>
        </div>
        <div>
          <h3 className="mb-5 text-xl text-gold">Contact</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" />{company.address || tbu}</li>
            <li className="flex gap-3"><Phone size={18} className="mt-0.5 shrink-0 text-gold" />{company.phone ? <a href={`tel:${company.phone}`}>{company.phone}</a> : tbu}</li>
            <li className="flex gap-3"><Mail size={18} className="mt-0.5 shrink-0 text-gold" />{company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : tbu}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/20">
        <p className="container-x py-6 text-xs text-ivory/55">&copy; {new Date().getFullYear()} Hyderabad Crop Science Pvt. Ltd. All rights reserved. Always read the product label before use.</p>
      </div>
    </footer>
  );
}
