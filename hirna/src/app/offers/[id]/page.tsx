import { notFound } from 'next/navigation';
import { getOfferById } from '@/lib/data/offers';
import { Button } from '@/components/ui/Button';

export default function OfferDetails({ params }: { params: { id: string } }) {
  const offer = getOfferById(params.id);
  if (!offer) return notFound();
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-sm text-slate-600">{offer.company.name} • {offer.location}</div>
      <h1 className="mt-1 text-3xl font-semibold text-indigo-900">{offer.title}</h1>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="text-xs px-2 py-1 rounded-pill bg-copper-600 text-white">{offer.type}</span>
        {offer.tags.map(t => (
          <span key={t} className="text-xs px-2 py-1 bg-slate-300/40 rounded">{t}</span>
        ))}
      </div>
      <p className="mt-6 text-slate-800 leading-7">{offer.description}</p>
      <div className="mt-8 flex gap-3">
        <Button>Apply now</Button>
        <Button variant="secondary">Save</Button>
      </div>
    </section>
  );
}

