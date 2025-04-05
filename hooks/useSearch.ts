import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Fee, User } from '@/types';
import useApi from '@/hooks/useApi';
import { buildUrlWithQuery, compositeRoute } from '@/utils/utils';
import { FeeApiRoutes } from '@/routes/FeeApiRoutes';
import { FilterState, useFilter } from '@/hooks/useFilter';
import { FeeRoutes } from '@/routes/FeeRoutes';
import { errorToast, successToast } from '@/components/ui/use-toast';
import { useFormValidator } from '@/hooks/useFormValidator';
import { useUser } from '@/hooks/useUser';
import useDebounceThrottle from '@/hooks/useDebounceThrottle';
import { UserApiRoutes } from '@/routes/UserApiRoutes';

const useSearch = () => {
  const router = useRouter();
  const { filters, resetFilters, applyFilters } = useFilter();
  const { get, post, isLoading, error, data } = useApi<Fee[]>();
  const { control, handleSubmit, formState } = useFormValidator({});
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { user, setUser } = useUser();
  const [searchTerm, setSearchTerm] = useState('');
  const [fees, setFees] = useState<Fee[]>([]);
  const [isLoadingFees, setIsLoadingFees] = useState(false);
  const api = useApi<Fee[]>();

  const debouncedSearchTerm = useDebounceThrottle(searchTerm, {
    delay: 500,
    limit: 1000,
  });

  const paidFees = user?.paidFees;

  const fetchUserFees = useCallback(async () => {
    if (!paidFees?.length) {
      setFees([]);
      return;
    }

    setIsLoadingFees(true);
    try {
      const fetchedFees = await Promise.all(
        paidFees.map(async (feeId) => {
          const url = buildUrlWithQuery(FeeApiRoutes.getFees, {
            _id: feeId,
          });
          const response = await api.get(url);
          return response?.data;
        })
      );

      const flattenedFees = fetchedFees
        .flat()
        .filter((fee): fee is Fee => fee !== null);
      setFees(flattenedFees);
    } catch (err) {
      setFees([]);
    } finally {
      setIsLoadingFees(false);
    }
  }, [paidFees]);

  const fetchFees = useCallback(async () => {
    try {
      await get(
        buildUrlWithQuery(FeeApiRoutes.getFees, {
          ...filters,
          department: user?.department,
          level: user?.level,
        })
      );
    } catch (e) {
      errorToast({
        title: 'Error!',
        description: 'Failed to fetch fees.',
      });
    }
  }, [filters, get, user?.department, user?.level]);

  useEffect(() => {
    fetchFees();
    fetchUserFees();
  }, [fetchFees]);

  const FilterFee = useCallback(
    async (newFilters: FilterState) => {
      try {
        await applyFilters(FeeRoutes.search, newFilters);
        successToast({ title: 'Success!', description: 'Fees filtered.' });
      } catch (e) {
        errorToast({
          title: 'Error!',
          description:
            e instanceof Error ? e.message : 'An unknown error occurred.',
        });
      }
    },
    [applyFilters]
  );

  useEffect(() => {
    if (debouncedSearchTerm) {
      FilterFee({ name: debouncedSearchTerm });
    }
  }, [debouncedSearchTerm, FilterFee]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleClearAll = () => {
    resetFilters(FeeRoutes.search);
    setSearchTerm('');
    setIsFilterOpen(false);
    fetchFees();
  };

  const handleRetry = () => {
    fetchFees();
  };

  const handleSearchClick = (id: string) => {
    router.push(compositeRoute(FeeRoutes.feeDetails, { id }));
  };

  const confirmPayment = async (
    feeId: string,
    userId: string,
    name: string
  ) => {
    // console.log('Request body:', { userId, feeId });
    // setIsPurchasing(true);
    try {
      const res = await post(FeeApiRoutes.purchaseFee, { userId, feeId });
      if (res.data) {
        successToast({
          title: 'Purchase Successful!',
          description: `You have paid for "${name}".`,
        });

        const userRes = await fetch(
          buildUrlWithQuery(UserApiRoutes.getUsers, { _id: user?._id })
        );

        const userData: User[] = await userRes.json();
        const firstUser = userData[0];

        setUser({ ...user, paidFees: firstUser.paidFees } as User);

        await fetchFees();
        await fetchUserFees();
        router.push(`${FeeRoutes.home}#paidFeesId`);
      }
    } catch (e) {
      errorToast({
        title: 'Purchase Failed',
        description:
          e instanceof Error ? e.message : 'Failed to complete purchase',
      });
    } finally {
      setIsPurchasing(false);
      // setSelectedFee(null);
    }
  };

  return {
    searchTerm,
    handleSearchChange,
    setSearchTerm,
    isLoading,
    error,
    handleRetry,
    data,
    handleSearchClick,
    confirmPayment,
    fees,
    isLoadingFees,
    user,
  };
};

export default useSearch;
