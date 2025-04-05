import useApi from '@/hooks/useApi';
import useSearch from '@/hooks/useSearch';
import { useUser } from '@/hooks/useUser';
import { FeeApiRoutes } from '@/routes/FeeApiRoutes';
import { Fee } from '@/types';
import { buildUrlWithQuery } from '@/utils/utils';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { LoaderCircle, CreditCard, Calendar, Lock, User } from 'lucide-react';

const FeeDetails = () => {
  const { confirmPayment } = useSearch();
  const { get, data, isLoading, error } = useApi<Fee[]>();
  const { user } = useUser();
  const { id } = useParams();

  useEffect(() => {
    get(buildUrlWithQuery(FeeApiRoutes.getFees, { _id: id }));
  }, [get, id]);

  const fee = data?.[0];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-2 text-gray-600">
          <LoaderCircle className="animate-spin h-5 w-5" />
          <span>Loading fee details...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-500 text-center">
          <p className="font-medium">Error loading fee details</p>
          <p className="text-sm">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!fee) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">No fee found for the given ID.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Fee Details</h1>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">Fee Name</span>
              <span className="font-medium text-gray-800">{fee.name}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">Department</span>
              <span className="font-medium text-gray-800">{fee.department}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">Level</span>
              <span className="font-medium text-gray-800">{fee.level}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Amount</span>
              <span className="text-lg font-semibold text-gray-800">₦{fee.price?.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Payment Details</h2>
          <form onSubmit={(e) => {
            e.preventDefault();
          }}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors"
                    required
                  />
                </div>
              </div>

              <button
                onClick={() => confirmPayment(id as string, user?._id as string, fee.name)}
                className="w-full py-3 bg-red-400 hover:bg-red-500 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Lock className="h-4 w-4" />
                Pay ₦{fee.price?.toLocaleString()}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FeeDetails;