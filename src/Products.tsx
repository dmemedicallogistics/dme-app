import Header from './Header';
import Footer from './Footer';
import { ArrowRight, Truck } from 'lucide-react';
import { CATEGORIES } from './lib/categories';

export default function Products() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="pt-36 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cream to-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="eyebrow mb-4">What We Supply</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-ink tracking-tight leading-[1.1] mb-5">Products</h1>
          <p className="text-lg text-stone-600 leading-relaxed">
            Specialists in bath safety and incontinence, with a full line of home medical supplies,
            delivered to the patient's door across Chicagoland.
          </p>
        </div>
      </section>
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map(({ slug, icon: Icon, title, summary }) => (
            <a key={slug} href={`/products/${slug}`} className="card group p-8 hover:border-red-600 hover:shadow-lift transition-all">
              <div className="w-14 h-14 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-center mb-5">
                <Icon className="h-7 w-7 text-red-600" />
              </div>
              <h2 className="font-display text-xl font-bold text-ink mb-2">{title}</h2>
              <p className="text-stone-500 text-sm leading-relaxed mb-5">{summary}</p>
              <span className="inline-flex items-center gap-2 font-semibold text-red-600 group-hover:gap-3 transition-all text-sm">
                Learn more <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
        <div className="max-w-7xl mx-auto card mt-6 p-7 flex flex-col md:flex-row md:items-center gap-5">
          <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Truck className="h-6 w-6 text-white" />
          </div>
          <p className="text-stone-600 text-sm leading-relaxed">
            Insurance verification, prior authorization requests, home delivery and refill coordination come with every order.
            No rentals or in-home installations; everything ships ready to use. Glucose meters and test strips are filled by
            the patient's pharmacy.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
