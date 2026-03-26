'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { GraduationCap, Search, BookMarked } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  const features = [
    {
      icon: <GraduationCap className="h-8 w-8 text-purple-400" />,
      title: 'View Results',
      description: 'Access your academic results across all levels and semesters.',
    },
    {
      icon: <Search className="h-8 w-8 text-purple-400" />,
      title: 'Search Easily',
      description: 'Quickly find your results using level and semester filters.',
    },
    {
      icon: <BookMarked className="h-8 w-8 text-purple-400" />,
      title: 'Organized Records',
      description: 'All your results structured and easy to navigate.',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      
      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Your Academic
          <span className="text-purple-500"> Results Portal</span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl text-lg">
          Track your performance, explore your results, and stay on top of your academic journey.
        </p>

        <div className="mt-8 flex gap-4">
          <Button
            onClick={() => router.push('/search')}
            className="bg-purple-600 hover:bg-purple-700 px-6 py-3 text-lg"
          >
            View Results
          </Button>

          <Button
            variant="outline"
            onClick={() => router.push('/auth/signin')}
            className="border-gray-700 text-gray-300 hover:bg-gray-800 px-6 py-3 text-lg"
          >
            Sign In
          </Button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-purple-500 transition"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} School Result System. All rights reserved.
      </footer>
    </main>
  );
}