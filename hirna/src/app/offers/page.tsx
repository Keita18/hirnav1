import { offers } from '@/lib/data/offers';
import { OfferCard } from '@/components/features/OfferCard';

export default function OffersPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-indigo-900">Offers</h1>
          <p className="text-slate-700 mt-2">Internships, apprenticeships and junior roles curated for students.</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {offers.map(o => (
          <OfferCard key={o.id} offer={o} />
        ))}
      </div>
    </section>
  );
}

