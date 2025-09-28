import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import type { Offer } from '@/lib/types';

export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-indigo-900 font-medium">{offer.title}</div>
            <div className="text-sm text-slate-600">{offer.company.name} • {offer.location}</div>
          </div>
          <span className="text-xs px-2 py-1 rounded-pill bg-copper-600 text-white">{offer.type}</span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-700 line-clamp-2">{offer.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {offer.tags.map(tag => (
            <span key={tag} className="text-xs px-2 py-1 bg-slate-300/40 rounded">{tag}</span>
          ))}
        </div>
        <div className="mt-4">
          <Link href={`/offers/${offer.id}`} className="text-sm text-indigo-900 hover:underline">View details</Link>
        </div>
      </CardContent>
    </Card>
  );
}

