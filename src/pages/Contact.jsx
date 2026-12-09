import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ChevronDown, CheckCircle2, AlertCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { company } from '../data/company';
import { img } from '../data/images';

const types = ['Product enquiry', 'Distributor enquiry', 'Technical support', 'Other'];
const empty = { name: '', email: '', phone: '', company: '', type: '', subject: '', message: '' };
const faqs = [
  ['How can I become a distributor?', 'Choose "Distributor enquiry" in the form and tell us about your region and business. Our team will respond.'],
  ['Where can I find usage instructions?', 'Always follow the approved label on the product pack. The website shows sample information only.'],
  ['Do you supply to farmers directly?', 'Please send an enquiry and we will guide you to the right channel in your area.'],
  ['How quickly do you reply?', 'Response times will be confirmed by the company once the enquiry channel goes live.'],
];

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address.';
  if (!/^[+\d][\d\s-]{7,15}$/.test(v.phone.trim())) e.phone = 'Enter a valid phone number (8 to 16 digits).';
  if (!v.type) e.type = 'Select an enquiry type.';
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject.';
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

function Field({ id, label, error, children }) {
  return (<div><label htmlFor={id} className="mb-2 block text-sm font-medium text-emerald">{label}</label>{children}{error && <p id={`${id}-err`} role="alert" className="mt-1.5 flex items-center gap-1 text-sm text-red-700"><AlertCircle size={14} />{error}</p>}</div>);
}

export default function Contact() {
  useDocumentTitle('Contact');
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [open, setOpen] = useState(0);
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }); };
  const submit = (e) => {
    e.preventDefault();
    const er = validate(v);
    setErrors(er);
    if (Object.keys(er).length === 0) { setDone(true); setV(empty); }
  };
  const p = (k) => ({ id: k, value: v[k], onChange: set(k), className: `input ${errors[k] ? 'border-red-600' : ''}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined });
  const tbu = <span className="text-charcoal/50">To be updated</span>;

  return (
    <>
      <PageHero variant="bottom" height="min-h-[55vh]" image={img.farmer} alt="Farmer standing in a green field" title="Let us talk" text="Product questions, partnerships and distributor enquiries all start here." />

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <SectionHeading title="Reach our team" text="Share what you are looking for and the right person will get back to you." />
            <ul className="mt-12 space-y-8">
              {[[MapPin, 'Office address', company.address], [Phone, 'Phone', company.phone && <a href={`tel:${company.phone}`}>{company.phone}</a>], [Mail, 'Email', company.email && <a href={`mailto:${company.email}`}>{company.email}</a>], [Clock, 'Business hours', company.hours]].map(([Icon, t, val]) => (
                <li key={t} className="flex gap-5 border-t border-gold/50 pt-6"><Icon className="shrink-0 text-gold-600" size={24} strokeWidth={1.5} /><div><h3 className="text-2xl text-emerald">{t}</h3><p className="mt-1 text-charcoal/80">{val || tbu}</p></div></li>
              ))}
            </ul>
          </div>

          <div className="border border-emerald/15 bg-white p-6 sm:p-10">
            <h2 className="text-4xl text-emerald">Business enquiry</h2>
            <p className="mt-2 text-sm text-charcoal/60">Demo form: nothing is sent anywhere. Connect a backend or email service to receive enquiries.</p>
            {done && (<div role="status" className="mt-6 flex gap-3 border border-emerald bg-emerald/5 p-4 text-emerald"><CheckCircle2 className="shrink-0" /><p>Form validated successfully. This demo does not send data; it has not been submitted to the company.</p></div>)}
            <form onSubmit={submit} noValidate className="mt-8 grid gap-6 sm:grid-cols-2">
              <Field id="name" label="Full name" error={errors.name}><input type="text" autoComplete="name" {...p('name')} /></Field>
              <Field id="email" label="Email address" error={errors.email}><input type="email" autoComplete="email" {...p('email')} /></Field>
              <Field id="phone" label="Phone number" error={errors.phone}><input type="tel" autoComplete="tel" {...p('phone')} /></Field>
              <Field id="company" label="Company name (optional)"><input type="text" autoComplete="organization" {...p('company')} /></Field>
              <Field id="type" label="Enquiry type" error={errors.type}><select {...p('type')}><option value="">Select type</option>{types.map((t) => <option key={t}>{t}</option>)}</select></Field>
              <Field id="subject" label="Subject" error={errors.subject}><input type="text" {...p('subject')} /></Field>
              <div className="sm:col-span-2"><Field id="message" label="Message" error={errors.message}><textarea rows={5} {...p('message')} /></Field></div>
              <div className="sm:col-span-2"><button type="submit" className="bg-emerald px-8 py-4 text-sm font-semibold text-ivory transition-colors hover:bg-gold hover:text-emerald-900">Send enquiry</button></div>
            </form>
          </div>
        </div>
      </section>

      {/* Distributor */}
      <section className="bg-emerald py-20 text-ivory">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div><h2 className="text-4xl sm:text-5xl">Become a distributor</h2><p className="mt-4 max-w-xl text-lg text-ivory/75">We are looking for partners who understand local farming needs. Select "Distributor enquiry" in the form above and tell us about your territory and experience.</p></div>
          <a href="#type" onClick={() => setV((x) => ({ ...x, type: 'Distributor enquiry' }))} className="justify-self-start border border-gold px-7 py-3.5 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-emerald-900 lg:justify-self-end">Start distributor enquiry</a>
        </div>
      </section>

      {/* Map */}
      <section className="py-20">
        <div className="container-x">
          {company.mapEmbedUrl ? (
            <iframe title="Office location map" src={company.mapEmbedUrl} loading="lazy" className="h-[420px] w-full border-0" />
          ) : (
            <div className="flex h-[320px] flex-col items-center justify-center border border-dashed border-emerald/30 bg-ivory-200 text-center"><MapPin className="text-gold-600" size={32} /><p className="mt-3 font-display text-3xl text-emerald">Map placeholder</p><p className="mt-1 text-sm text-charcoal/60">Add a Google Maps embed URL in src/data/company.js</p></div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-28">
        <div className="container-x max-w-3xl">
          <SectionHeading title="Frequently asked questions" />
          <ul className="mt-10 divide-y divide-emerald/15 border-y border-emerald/15">
            {faqs.map(([q, a], i) => (
              <li key={q}>
                <button className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-2xl text-emerald" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  {q}<ChevronDown className={`shrink-0 text-gold-600 transition-transform ${open === i ? 'rotate-180' : ''}`} />
                </button>
                <div id={`faq-${i}`} hidden={open !== i} className="pb-6 text-charcoal/75">{a}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
