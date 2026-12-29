import { forwardRef, type JSX } from 'react';
import type * as React from 'react';
import { hasCustomWidthClass } from './inputWidth';

export const inputBaseClasses = `
px-2
py-1
rounded-sm
bg-white

appearance-none
ring-2
ring-gray-400

focus:outline-hidden
focus:ring-3
focus:ring-indigo-500

dark:focus:ring-fuchsia-500
dark:ring-gray-500
dark:bg-gray-900
`;

export const inputClasses = `w-full ${inputBaseClasses}`;

export interface InputProps extends React.ComponentPropsWithoutRef<'input'> {
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ fullWidth, className, ...props }, ref): JSX.Element => {
    const useFullWidth = fullWidth ?? !hasCustomWidthClass(className);

    return (
      <input
        ref={ref}
        className={`${useFullWidth ? 'w-full ' : ''}${inputBaseClasses} ${className ?? ''}`}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
