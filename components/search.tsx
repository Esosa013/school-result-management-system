'use client';

import { useEffect, useState } from 'react';
import useApi from '@/hooks/useApi';
import { Result } from '@/types';
import { buildUrlWithQuery } from '@/utils/utils';
import { useRouter } from 'next/navigation';
import { ResultApiRoutes } from '@/routes/ResultApiRoutes';
import { Button } from '@/components/ui/button';
import { LoaderCircle } from 'lucide-react';

export default function SearchPage() {
  const { get, data, isLoading } = useApi<Result[]>();
  const router = useRouter();

  const [level, setLevel] = useState('');
  const [semester, setSemester] = useState('');

  const fetchResults = () => {
    get(
      buildUrlWithQuery(ResultApiRoutes.getResults, {
        level,
        semester,
      })
    );
  };

  useEffect(() => {
    fetchResults();
  }, []);

  return (
    <main className="min-h-screen bg-gray-950 text-white pt-24 px-4">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <h1 className="text-3xl font-bold mb-6">
          Search Results
        </h1>

        {/* FILTERS */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-8 flex flex-col md:flex-row gap-4">

          {/* LEVEL */}
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-gray-300"
          >
            <option value="">All Levels</option>
            <option value="100">100 Level</option>
            <option value="200">200 Level</option>
            <option value="300">300 Level</option>
            <option value="400">400 Level</option>
          </select>

          {/* SEMESTER */}
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-gray-300"
          >
            <option value="">All Semesters</option>
            <option value="first">First Semester</option>
            <option value="second">Second Semester</option>
          </select>

          {/* BUTTON */}
          <Button
            onClick={fetchResults}
            className="bg-purple-600 hover:bg-purple-700"
          >
            Search
          </Button>
        </div>

        {/* LOADING */}
        {isLoading && (
          <div className="flex items-center justify-center text-gray-400">
            <LoaderCircle className="animate-spin mr-2" />
            Loading results...
          </div>
        )}

        {/* RESULTS */}
        <div className="grid md:grid-cols-2 gap-6">
          {data?.map((result) => (
            <div
              key={result._id?.toString()}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-purple-500 transition"
            >
              <h2 className="text-xl font-semibold mb-2">
                {result.level} Level — {result.semester}
              </h2>

              <p className="text-gray-400 text-sm mb-4">
                {result.department}
              </p>

              <p className="text-gray-500 text-sm mb-4">
                Courses: {result.courses.length}
              </p>

              <Button
                onClick={() => router.push(`/results/${result._id}`)}
                className="w-full bg-purple-600 hover:bg-purple-700"
              >
                View Result
              </Button>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {!isLoading && data?.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            No results found.
          </div>
        )}

      </div>
    </main>
  );
}