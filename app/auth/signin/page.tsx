'use client';

import React, { useState } from 'react';
import { useFormValidator } from '@/hooks/useFormValidator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LoaderCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useRouter } from 'next/navigation';
import { useUser } from '@/hooks/useUser';
import { signInValidationSchema, signInDefaultValues } from './constant';
import useApi from '@/hooks/useApi';
import { User } from '@/types';
import { buildUrlWithQuery } from '@/utils/utils';
import { UserApiRoutes } from '@/routes/UserApiRoutes';
import { ResultRoutes } from '@/routes/ResultRoutes';

export default function SignIn() {
  const { setUser } = useUser();
  const { successToast, errorToast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { get } = useApi<User[]>();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useFormValidator({
    validationSchema: signInValidationSchema,
    defaultValues: signInDefaultValues,
  });

  const onSubmit = async (formData: { matricNo: string; password: string }) => {
    try {
      setIsLoading(true);
      const response = await get(
        buildUrlWithQuery(UserApiRoutes.getUsers, {
          matricNo: formData.matricNo,
          password: formData.password,
        })
      );

      if (!response.data || response.data.length === 0) {
        errorToast({
          title: 'Sign In Failed',
          description: 'Invalid credentials',
        });
        return;
      }

      const userData = response.data[0];
      setUser({
        _id: userData._id || '',
        password: userData.password || '',
        matricNo: userData.matricNo || '',
        name: userData.name || '',
        department: userData.department || '',
        level: userData.level || 100,
      });

      successToast({
        title: 'Sign In Successful',
        description: 'You have been logged in!',
      });

      router.push(ResultRoutes.home);
    } catch (err: any) {
      console.error('Sign in error:', err);
      errorToast({
        title: 'Sign In Error',
        description: err.message || 'Failed to sign in. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="max-w-md w-full p-8 bg-gray-900 border border-gray-800 rounded-xl">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Sign In
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2 text-white">
            <h2 className="text-gray-300 font-medium">Matric Number</h2>
            <Input
              name="matricNo"
              control={control}
              placeholder="Enter your matric number"
              type="text"
              className="w-full bg-gray-800 text-gray-100 border border-gray-700 placeholder-gray-400 focus:ring-purple-500 focus:border-purple-500"
            />
            {errors.matricNo && (
              <p className="text-red-500 text-sm">{errors.matricNo.message as string}</p>
            )}
          </div>

          <div className="space-y-2">
            <h2 className="text-gray-300 font-medium">Password</h2>
            <Input
              name="password"
              control={control}
              placeholder="Enter your password"
              type="password"
              className="w-full bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:ring-purple-500 focus:border-purple-500"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message as string}</p>
            )}
          </div>

          {errors.root && (
            <p className="text-red-500 text-sm text-center">{errors.root.message}</p>
          )}

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium"
          >
            {isLoading ? <LoaderCircle className="animate-spin" /> : 'Sign In'}
          </Button>
        </form>
      </div>
    </div>
  );
}