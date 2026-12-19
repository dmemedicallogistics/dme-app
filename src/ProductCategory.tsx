import Header from './Header';
import Footer from './Footer';
import { CheckCircle, Phone, Printer, ArrowRight, FileText, Shield } from 'lucide-react';
import { CATEGORIES, type Category } from './lib/categories';

export default function ProductCategory({ category }: { category: Category }) {
  const { icon: Icon, title, intro, items, whoFor, needs, coverage, faqs } = category;
  const others = CATEGORIES.filter(c => c.slug !== category.slug);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* ── HERO ── */}
      <section className="pt-36 pb-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cream to-white">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-stone-500 mb-6" aria-label="Breadcrumb">
            <a href="/" className="hover:text-red-600">Home</a>
            <span className="mx-2">/</span>
            <a href="/products" className="hover:text-red-600">Products</a>
            <span className="mx-2">/</span>
            <span className="text-stone-700">{title}</span>
          </nav>
          <div className="flex items-start gap-5">
            <div className="hidden sm:flex w-16 h-16 bg-red-50 border border-red-100 rounded-2xl items-center justify-center flex-shrink-0">
              <Icon className="h-8 w-8 text-red-600" />
            </div>
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-ink tracking-tight leading-[1.1] mb-5">{title}</h1>
              <p className="text-lg sm:text-xl text-stone-600 leading-relaxed max-w-3xl">{intro}</p>
              <div className="flex flex-wrap gap-4 mt-8">
                <a href="tel:+16308850414" className="btn-primary !px-7 !py-3.5">
                  <Phone className="h-5 w-5" /> Call (630) 885-0414
                </a>
                <a href="/intake-form.pdf.pdf" download="DME-Medical-Logistics-Patient-Intake-Form.pdf" className="btn-secondary !px-7 !py-3.5">
                  <FileText className="h-5 w-5" /> Download Intake Form
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE SUPPLY / WHO IT'S FOR ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="card p-8">
            <h2 className="font-display text-xl font-bold text-ink mb-5">What we supply</h2>
            <ul className="space-y-3">
              {items.map(item => (
                <li key={item} className="flex items-start gap-2.5 text-stone-700 text-[15px]">
                  <CheckCircle className="h-4 w-4 text-red-600 flex-shrink-0 mt-1" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-8">
            <h2 className="font-display text-xl font-bold text-ink mb-5">Who it's for</h2>
            <ul className="space-y-3">
              {whoFor.map(item => (
                <li key={item} className="flex items-start gap-2.5 text-stone-700 text-[15px]">
                  <CheckCircle className="h-4 w-4 text-red-600 flex-shrink-0 mt-1" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── HOW TO ORDER / COVERAGE ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="card p-8">
            <h2 className="font-display text-xl font-bold text-ink mb-2">How to order</h2>
            <p className="text-stone-600 text-[15px] leading-relaxed mb-5">
              Providers fax the completed intake form to <span className="font-semibold text-stone-800">(630) 360-2011</span>.
              Patients and caregivers can simply call us, and we work with the doctor. Please send:
            </p>
            <ul className="space-y-3">
              {needs.map(item => (
                <li key={item} className="flex items-start gap-2.5 text-stone-700 text-[15px]">
                  <Printer className="h-4 w-4 text-red-600 flex-shrink-0 mt-1" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-8">
            <h2 className="font-display text-xl font-bold text-ink mb-2">Insurance and coverage</h2>
            <p className="text-stone-600 text-[15px] leading-relaxed mb-5">{coverage}</p>
            <ul className="space-y-2 text-[15px]">
              <li><a href="/illinois-medicaid" className="inline-flex items-center gap-2 font-semibold text-red-600 hover:gap-3 transition-all">How Illinois Medicaid orders work <ArrowRight className="h-4 w-4" /></a></li>
              <li><a href="/#insurance" className="inline-flex items-center gap-2 font-semibold text-red-600 hover:gap-3 transition-all">All insurance we work with <ArrowRight className="h-4 w-4" /></a></li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      {faqs.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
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
      )}

      {/* ── OTHER CATEGORIES ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-ink mb-6 text-center">More of what we supply</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {others.map(({ slug, icon: OtherIcon, title: otherTitle }) => (
              <a key={slug} href={`/products/${slug}`} className="card p-5 flex items-center gap-3 hover:border-red-600 hover:shadow-lift transition-all">
                <OtherIcon className="h-5 w-5 text-red-600 flex-shrink-0" />
                <span className="font-semibold text-ink text-[15px]">{otherTitle}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <div className="bg-gradient-to-br from-red-700 to-red-900 py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Shield className="h-10 w-10 text-red-200 mx-auto mb-5" />
          <h2 className="font-display text-3xl font-extrabold text-white mb-4">We check coverage before anything ships</h2>
          <p className="text-lg text-red-100/90 mb-8">Call and talk to a local person, Monday to Friday, 9 AM to 5 PM.</p>
          <a href="tel:+16308850414" className="inline-flex items-center gap-2 bg-white text-red-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-red-50 transition-colors shadow-lift">
            <Phone className="h-5 w-5" /> (630) 885-0414
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
