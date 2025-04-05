import React, { useState, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  LoaderCircle,
  Search as SearchIcon,
  X,
  RefreshCw,
  Download
} from 'lucide-react';
import useSearch from '@/hooks/useSearch';
import { Card, CardFooter, CardHeader, CardContent } from './ui/card';
import { createReceipt } from '@/utils/pdfUtils';

const Search = () => {
  const {
    data,
    handleSearchClick,
    fees,
    isLoadingFees,
    user,
  } = useSearch();

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [availableFees, setAvailableFees] = useState<any[]>([]);

  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      setAvailableFees(data);
    }
  }, [data]);

  const filteredSuggestions = inputValue
    ? availableFees.filter(fee =>
        fee.name.toLowerCase().includes(inputValue.toLowerCase())
      )
    : [];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setShowSuggestions(true);
  };

  const handleSelectFee = (selectedFee: any) => {
    if (selectedFee && selectedFee._id) {
      handleSearchClick(selectedFee._id);
      setInputValue(selectedFee.name);
      setShowSuggestions(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white mt-16 shadow-sm border-b border-gray-200">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Search Fees</h1>
            <div className="w-full">
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder="Search fees..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all duration-200"
                />
                {inputValue && (
                  <button
                    onClick={() => {
                      setInputValue('');
                      setShowSuggestions(false);
                    }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                
                {showSuggestions && inputValue && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                    {filteredSuggestions.length > 0 ? (
                      <ul className="py-1">
                        {filteredSuggestions.map((fee) => (
                          <li
                            key={fee._id}
                            onClick={() => handleSelectFee(fee)}
                            className="px-4 py-2 hover:bg-red-50 cursor-pointer text-gray-800 transition-colors"
                          >
                            <div className="font-medium">{fee.name}</div>
                            {fee.department && (
                              <div className="text-sm text-gray-500">
                                {fee.department} • Level {fee.level}
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="px-4 py-2 text-gray-500">
                        {isLoadingFees ? (
                          <div className="flex items-center gap-2">
                            <LoaderCircle className="animate-spin h-4 w-4" />
                            Loading fees...
                          </div>
                        ) : (
                          'No matching fees found'
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Paid Fees</h2>
          {user && (
            <div className="text-sm text-gray-500">
              {user.name} • {user.matricNo}
            </div>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {fees.map((fee) => (
            <Card key={fee._id as string} className="bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-4">
                <h3 className="text-lg font-semibold text-gray-800">{fee.name}</h3>
                <div className="text-sm text-gray-500">
                  {fee.department} • Level {fee.level}
                </div>
              </CardHeader>
              <CardContent className="pt-0 pb-4">
                <div className="text-lg font-medium text-gray-900">
                  ₦{fee.price?.toLocaleString()}
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button
                  onClick={() =>
                    createReceipt(
                      {
                        name: fee.name,
                        student_name: user?.name as string,
                        student_matric_no: user?.matricNo as string,
                        price: `NGN ${fee.price}`,
                        department: fee.department,
                        level: fee.level,
                      },
                      'Bingham University',
                      `${fee.name}-${user?.name}`,
                    )
                  }
                  className="w-full bg-red-400 hover:bg-red-500 text-white font-medium flex items-center justify-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download Receipt
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {fees.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No paid fees found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;