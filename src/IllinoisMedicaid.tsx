import Header from './Header';
import Footer from './Footer';
import { CheckCircle, Phone, FileText, ArrowRight, Info } from 'lucide-react';
import { CATEGORIES } from './lib/categories';

const steps = [
  { n: '1', title: 'Send the order', desc: 'The doctor\u2019s office faxes the intake form and a signed order to (630) 360-2011, or the patient or caregiver calls us and we contact the doctor.' },
  { n: '2', title: 'We check eligibility', desc: 'We confirm the patient\u2019s Medicaid eligibility and which plan they are in before every order.' },
  { n: '3', title: 'We request approval if needed', desc: 'Some items, and amounts above Medicaid\u2019s monthly limits, need prior approval. We request it for you.' },
  { n: '4', title: 'Delivered to the home', desc: 'Supplies ship to the patient\u2019s door. For monthly supplies, we confirm with the patient or caregiver before each delivery.' },
];

const faqs = [
  { q: 'Does the patient pay anything?', a: 'No. Illinois Medicaid patients are not billed for covered items. If an item is not covered, we tell you before anything ships.' },
  { q: 'What if the patient\u2019s Medicaid is through a HealthChoice Illinois plan?', a: 'Most Illinois Medicaid members are in a HealthChoice Illinois health plan, such as Aetna Better Health, Blue Cross Community, CountyCare, Meridian or Molina. Each plan has its own rules and supplier network, so call us and we check whether we can serve that plan before the order moves forward.' },
  { q: 'What does the doctor\u2019s order need to include?', a: 'The patient\u2019s name, the items, the quantity, how long they are needed, the date, and the prescriber\u2019s signature and credentials. Orders must come from an MD, DO, APN or PA, and are renewed at least every 12 months.' },
  { q: 'What about patients with both Medicare and Medicaid?', a: 'Call us. Medicare orders are fulfilled through our established, Medicare-enrolled partner supplier, and we coordinate the whole order.' },
  { q: 'Do you supply diabetic testing supplies?', a: 'No. Illinois Medicaid covers glucose meters and test strips through pharmacies, so the patient\u2019s pharmacy fills them.' },
];

export default function IllinoisMedicaid() {
  const medicaidLines = CATEGORIES;

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* ── HERO ── */}
      <section className="pt-36 pb-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cream to-white">
        <div className="max-w-4xl mx-auto">
          <p className="eyebrow mb-4">Insurance</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-ink tracking-tight leading-[1.1] mb-5">
            Medical supplies for Illinois Medicaid patients
          </h1>
          <p className="text-lg sm:text-xl text-stone-600 leading-relaxed">
            DME Medical Logistics is a licensed Illinois home medical equipment supplier enrolled with Illinois Medicaid (HFS).
            We verify eligibility, request prior approval when it is needed, and deliver to the patient's home across Chicagoland.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <a href="tel:+16308850414" className="btn-primary !px-7 !py-3.5">
              <Phone className="h-5 w-5" /> Call (630) 885-0414
            </a>
            <a href="/intake-form.pdf.pdf" download="DME-Medical-Logistics-Patient-Intake-Form.pdf" className="btn-secondary !px-7 !py-3.5">
              <FileText className="h-5 w-5" /> Download Intake Form
            </a>
          </div>
        </div>
      </section>

      {/* ── WHAT WE SUPPLY ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title text-center mb-3">What we supply to Medicaid patients</h2>
          <p className="text-stone-600 text-center max-w-2xl mx-auto mb-10">
            Illinois Medicaid covers these lines with a doctor's order, within its quantity limits and approval rules.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {medicaidLines.map(({ slug, icon: Icon, title }) => (
              <a key={slug} href={`/products/${slug}`} className="card p-5 flex items-center gap-3 hover:border-red-600 hover:shadow-lift transition-all">
                <Icon className="h-5 w-5 text-red-600 flex-shrink-0" />
                <span className="font-semibold text-ink text-[15px]">{title}</span>
                <ArrowRight className="h-4 w-4 text-stone-400 ml-auto" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center mb-10">How a Medicaid order works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ n, title, desc }) => (
              <div key={n} className="card p-7">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center font-display font-extrabold text-xl text-white mb-5">{n}</div>
                <h3 className="font-display font-bold text-ink mb-2">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT TO KNOW ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto card p-8">
          <div className="flex items-center gap-3 mb-5">
            <Info className="h-6 w-6 text-red-600" />
            <h2 className="font-display text-xl font-bold text-ink">Good to know</h2>
          </div>
          <ul className="space-y-3">
            {[
              'Medicaid sets monthly limits on supplies such as incontinence products. Amounts above the limit need prior approval for the whole order, which we request.',
              'For monthly supplies, we confirm with the patient or caregiver before each shipment that the supplies are still needed.',
              'Covered items are delivered at no cost to the patient, with no delivery charge.',
            ].map(item => (
              <li key={item} className="flex items-start gap-2.5 text-stone-700 text-[15px]">
                <CheckCircle className="h-4 w-4 text-red-600 flex-shrink-0 mt-1" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-center mb-10">Common questions</h2>
          <div className="space-y-3">
            {faqs.map(({ q, a }) => (
              <details key={q} className="card group px-6 py-5 open:shadow-lift transition-shadow">
                <summary className="flex items-center justify-between cursor-pointer list-none font-display font-bold text-ink text-[15px]">
                  {q}
                  <span className="ml-4 text-red-600 text-xl leading-none group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-stone-600 text-[15px] leading-relaxed mt-3">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
