'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import useApi from '@/hooks/useApi';
import { Result } from '@/types/result';
import { LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ResultApiRoutes } from '@/routes/ResultApiRoutes';
import { compositeRoute } from '@/utils/utils';

export default function ResultPage() {
  const router = useRouter();
  const params = useParams();
  const resultId = params?.id as string;

  const { get, data, isLoading } = useApi<Result>();

  const fetchResult = async () => {
    if (!resultId) return;
    get(compositeRoute(ResultApiRoutes.getResultsById, { id: resultId }));
  };

  useEffect(() => {
    fetchResult();
  }, [resultId]);

  return (
    <div className="min-h-screen bg-gray-950 text-white pt-24 px-4">
      <div className="max-w-4xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Student Result</h1>
          <Button
            onClick={() => router.back()}
            className="bg-purple-600 hover:bg-purple-700"
          >
            Back
          </Button>
        </div>

        {/* LOADING */}
        {isLoading && (
          <div className="flex items-center justify-center text-gray-400 mt-20">
            <LoaderCircle className="animate-spin mr-2" />
            Loading result...
          </div>
        )}

        {/* RESULT DETAILS */}
        {data && !isLoading && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
            <h2 className="text-2xl font-semibold">{data.name}</h2>
            <p className="text-gray-400">
              Student ID: {data.studentId} | Department: {data.department}
            </p>
            <p className="text-gray-400">
              Level: {data.level} | Semester: {data.semester.charAt(0).toUpperCase() + data.semester.slice(1)}
            </p>

            <div className="mt-4">
              <h3 className="text-xl font-semibold mb-2">Courses</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {data.courses.map((course, index) => (
                  <div
                    key={index}
                    className="bg-gray-800 p-4 rounded-lg border border-gray-700"
                  >
                    <p className="font-medium">{course.course}</p>
                    <p className="text-gray-400 text-sm">
                      Score: {course.score} | Grade: {course.grade}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {data.GPA !== undefined && (
              <p className="mt-4 text-lg font-semibold text-purple-400">
                GPA: {data.GPA.toFixed(2)}
              </p>
            )}
          </div>
        )}

        {/* EMPTY STATE */}
        {!isLoading && !data && (
          <div className="text-center text-gray-500 mt-10">
            Result not found.
          </div>
        )}
      </div>
    </div>
  );
}