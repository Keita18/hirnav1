import { Offer } from '@/lib/types';

export const offers: Offer[] = [
  {
    id: 'of_001',
    title: 'Frontend Developer Intern (React + TypeScript)',
    company: { id: 'co_hirna', name: 'HIRNA Labs', location: 'Remote' },
    type: 'Internship',
    location: 'Remote',
    tags: ['React', 'TypeScript', 'Tailwind'],
    postedAt: new Date().toISOString(),
    stipend: 700,
    description: 'Work with the HIRNA team to build student-first experiences using Next.js and Tailwind. Collaborate with design and coaching teams to ship features quickly.'
  },
  {
    id: 'of_002',
    title: 'Data Analyst Apprentice',
    company: { id: 'co_insight', name: 'Insight EDU', location: 'Paris, FR' },
    type: 'Apprenticeship',
    location: 'Paris, FR',
    tags: ['SQL', 'Python', 'PowerBI'],
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    description: 'Assist with building dashboards and analyzing student engagement data.'
  },
  {
    id: 'of_003',
    title: 'Junior Full‑Stack Developer',
    company: { id: 'co_techly', name: 'Techly', location: 'Casablanca, MA' },
    type: 'Full-time',
    location: 'Casablanca, MA',
    tags: ['Node', 'React', 'PostgreSQL'],
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    description: 'Build end-to-end features across the stack with a supportive senior team.'
  }
];

export function getOfferById(id: string) {
  return offers.find(o => o.id === id);
}

