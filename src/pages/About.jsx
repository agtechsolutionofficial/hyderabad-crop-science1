import { FlaskConical, ShieldCheck, Factory, Target, Eye, Leaf, Handshake, Lightbulb, Scale } from 'lucide-react';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import Reveal from '../components/Reveal';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { img } from '../data/images';

// Timeline entries are placeholders. Replace with the company's real milestones.
const timeline = [
  { y: 'Foundation', t: 'Hyderabad Crop Science Pvt. Ltd. begins with a focus on crop protection for local farmers.' },
  { y: 'Range expansion', t: 'Portfolio grows to cover fungicides, herbicides, growth regulators and nutrition.' },
  { y: 'Facility growth', t: 'Manufacturing and quality systems are strengthened to support wider distribution.' },
  { y: 'Today', t: 'A broader catalogue and a growing distributor network across regions.' },
];
const values = [[Leaf, 'Farmer first', 'Every decision is tested against what helps the farmer.'], [Scale, 'Integrity', 'Honest labels, honest guidance, no exaggerated claims.'], [Lightbulb, 'Curiosity', 'We keep learning from the lab and from the field.'], [Handshake, 'Partnership', 'Distributors and growers are long-term partners.']];

export default function About() {
  useDocumentTitle('About');
  return (
    <>
      <PageHero variant="split" image={img.farm} alt="Rows of crops across a farm" title="Rooted in the soil, led by science" note="Our company profile: who we are, how we work and what we stand for." />

      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeading title="Our journey" /></div>
          <Reveal className="space-y-6 text-lg leading-relaxed text-charcoal/80 lg:col-span-7 lg:columns-2 lg:gap-10 lg:space-y-0">
            <p className="mb-6 lg:mb-6">Hyderabad Crop Science Pvt. Ltd. is a crop science company that develops and supplies protection and nutrition products for Indian agriculture.</p>
            <p className="mb-6">We combine laboratory work with practical field feedback, so that each product addresses a real problem a farmer faces during the season.</p>
            <p>This page contains sample narrative. Replace it with the company's verified history, leadership and milestones.</p>
          </Reveal>
        </div>
        <div className="container-x mt-16"><Reveal><Img src={img.tractor} alt="Tractor working a field" className="aspect-[21/9] w-full" /></Reveal></div>
      </section>

      {/* Timeline */}
      <section className="bg-emerald py-24 text-ivory lg:py-32">
        <div className="container-x">
          <SectionHeading light title="Milestones" text="Placeholder milestones, shown in order of progress." />
          <ol className="relative mt-16 grid gap-10 lg:grid-cols-4">
            <span className="absolute left-0 top-3 hidden h-px w-full bg-gold/40 lg:block" aria-hidden="true" />
            {timeline.map((m, i) => (
              <Reveal as="li" key={m.y} delay={i * 0.1} className="relative border-l border-gold/40 pl-6 lg:border-0 lg:pl-0 lg:pt-10">
                <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 bg-gold lg:left-0 lg:top-[7px]" aria-hidden="true" />
                <h3 className="text-3xl text-gold">{m.y}</h3>
                <p className="mt-3 text-ivory/75">{m.t}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-px bg-emerald/20 md:grid-cols-2">
          {[[Eye, 'Vision', 'To be a trusted name in crop science, known for products that farmers rely on season after season.'], [Target, 'Mission', 'To deliver effective, responsibly made crop solutions and to support farmers with clear, practical guidance.']].map(([Icon, t, d]) => (
            <Reveal key={t} className="bg-ivory p-10 lg:p-16"><Icon className="text-gold-600" size={34} strokeWidth={1.3} /><h2 className="mt-6 text-5xl text-emerald">{t}</h2><p className="mt-4 text-lg text-charcoal/75">{d}</p></Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-ivory-200 py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading title="What we value" />
          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([Icon, t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="border-t border-gold pt-6"><Icon className="text-emerald" size={28} strokeWidth={1.4} /><h3 className="mt-4 text-3xl text-emerald">{t}</h3><p className="mt-2 text-charcoal/70">{d}</p></Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* R&D, QA, Manufacturing */}
      {[
        [FlaskConical, 'Research and development', 'Our R&D work focuses on formulation quality, compatibility and field relevance. Trial data and farmer feedback inform improvements to the range.', img.lab, false],
        [ShieldCheck, 'Quality assurance', 'Quality checks are applied at raw material intake, during processing and before dispatch, with batch records kept for traceability.', img.lab2, true],
        [Factory, 'Manufacturing capabilities', 'Our facility supports liquid, powder and granular formulations with controlled processes and safe handling practices.', img.factory2, false],
      ].map(([Icon, t, d, im, flip]) => (
        <section key={t} className="py-20 lg:py-28">
          <div className="container-x grid items-center gap-14 lg:grid-cols-2">
            <Reveal className={flip ? 'lg:order-2' : ''}><Img src={im} alt={t} className="aspect-[4/3] w-full" /></Reveal>
            <Reveal delay={0.1} className={flip ? 'lg:order-1' : ''}>
              <Icon className="text-gold-600" size={32} strokeWidth={1.3} />
              <h2 className="mt-5 text-4xl text-emerald sm:text-5xl">{t}</h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-charcoal/75">{d}</p>
            </Reveal>
          </div>
        </section>
      ))}

      {/* Certifications */}
      <section className="bg-emerald-900 py-24 text-ivory">
        <div className="container-x">
          <SectionHeading light title="Certifications and achievements" text="Add verified licences, certifications and awards here. None are claimed on this demo site." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {['Manufacturing licence', 'Quality management certificate', 'Regulatory registrations', 'Awards and recognition'].map((c) => (
              <li key={c} className="border border-gold/40 p-6"><p className="font-display text-2xl text-gold">{c}</p><p className="mt-2 text-sm text-ivory/60">To be updated</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 text-center">
        <div className="container-x"><Reveal><h2 className="mx-auto max-w-2xl text-4xl text-emerald sm:text-5xl">Work with Hyderabad Crop Science</h2></Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-4"><Button to="/contact" variant="emerald">Contact us</Button><Button to="/products" variant="outlineDark">View products</Button></div></div>
      </section>
    </>
  );
}
