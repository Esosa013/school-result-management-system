import useApi from '@/hooks/useApi';
import { Result } from '@/types';
import { buildUrlWithQuery } from '@/utils/utils';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { LoaderCircle } from 'lucide-react';
import { ResultApiRoutes } from '@/routes/ResultApiRoutes';

const ResultDetails = () => {
  const { get, data, isLoading, error } = useApi<Result[]>();
  const { id } = useParams();

  useEffect(() => {
    get(buildUrlWithQuery(ResultApiRoutes.getResults, { _id: id }));
  }, [get, id]);

  const result = data?.[0];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-gray-400">
        <LoaderCircle className="animate-spin mr-2" />
        Loading result...
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-gray-400">
        Result not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 pt-24 px-4">
      <div className="max-w-4xl mx-auto bg-gray-900 p-6 rounded-xl border border-gray-800">
        
        <h1 className="text-2xl font-bold text-white mb-4">
          {result.name} — {result.level} Level ({result.semester})
        </h1>

        <p className="text-gray-400 mb-6">{result.department}</p>

        {/* Courses Table */}
        <div className="overflow-hidden rounded-lg border border-gray-800">
          <table className="w-full text-left">
            <thead className="bg-gray-800 text-gray-300">
              <tr>
                <th className="p-3">Course</th>
                <th className="p-3">Score</th>
                <th className="p-3">Grade</th>
              </tr>
            </thead>
            <tbody>
              {result.courses.map((course, index) => (
                <tr key={index} className="border-t border-gray-800">
                  <td className="p-3 text-white">{course.course}</td>
                  <td className="p-3 text-gray-300">{course.score}</td>
                  <td className="p-3 text-purple-400 font-semibold">
                    {course.grade}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* GPA */}
        <div className="mt-6 text-right">
          <span className="text-gray-400 mr-2">GPA:</span>
          <span className="text-xl font-bold text-purple-400">
            {result.GPA}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ResultDetails;