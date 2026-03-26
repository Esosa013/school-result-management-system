'use client';

import React, { useState } from 'react';
import { useController, Control } from 'react-hook-form';
import { TextField, TextFieldProps } from '@mui/material';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@utils/utils'; // utility to join class names

export interface InputProps
  extends Omit<TextFieldProps, 'name' | 'value' | 'onChange' | 'onBlur'> {
  control: Control<any>; // adjust 'any' to your form values type
  name: string;
  type?: string;
}

export const Input: React.FC<InputProps> = ({
  className,
  name,
  type = 'text',
  control,
  ...props
}) => {
  const {
    field,
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  return (
    <div className={cn('w-full', className)}>
      <TextField
        type={type === 'password' && !showPassword ? 'password' : 'text'}
        {...field}
        {...props}
        fullWidth
        error={!!error}
        placeholder={props.placeholder}
        InputProps={{
          endAdornment:
            type === 'password' ? (
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="mr-2 flex items-center justify-center"
              >
                {showPassword ? (
                  <EyeOff size={20} className="text-gray-400" />
                ) : (
                  <Eye size={20} className="text-gray-400" />
                )}
              </button>
            ) : null,
         sx: {
            color: 'white',
            backgroundColor: '#1f2937',
            borderRadius: '0.5rem',
            '& .MuiOutlinedInput-input': {
              padding: '0.625rem 0.75rem', // increased vertical padding slightly
            },
            '& .MuiInputBase-input::placeholder': {
              color: '#9ca3af',
              opacity: 1,
            },
            '& fieldset': {
              borderColor: '#374151',
            },
            '&:hover fieldset': {
              borderColor: '#8b5cf6',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#8b5cf6',
            },
          },
        }}
      />
      {error && (
        <span className="text-red-500 text-sm mt-1 block">
          {error.message}
        </span>
      )}
    </div>
  );
};