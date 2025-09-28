import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-white to-slate-300/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl text-indigo-900 leading-tight tracking-tight">
                From learning to landing the role —
                <span className="text-copper-600"> Hirna </span>
                guides every step.
              </h1>
              <p className="mt-4 text-slate-700 max-w-xl">Find opportunities, book coaches, and access programs that move your career forward.</p>
              <div className="mt-6 flex gap-3">
                <Link href="/dashboard"><Button>Get started</Button></Link>
                <Link href="/offers"><Button variant="secondary">Explore offers</Button></Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="h-full">
                <CardHeader>
                  <div className="font-medium">Top Coaches</div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-slate-600">Handpicked mentors to accelerate your journey.</div>
                </CardContent>
              </Card>
              <Card className="h-full">
                <CardHeader>
                  <div className="font-medium">Hot Offers</div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-slate-600">Internships and roles tailored to your profile.</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Value props */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {["Coaching", "Opportunities", "Programs"].map((title) => (
              <Card key={title}>
                <CardHeader>
                  <div className="text-lg font-medium text-indigo-900">{title}</div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-700">Curated and personalized to get you to the next step.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

