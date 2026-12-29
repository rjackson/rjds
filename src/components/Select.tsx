import { forwardRef, type JSX } from 'react';
import type * as React from 'react';
import { inputBaseClasses } from './Input';
import { hasCustomWidthClass } from './inputWidth';

export interface SelectProps extends React.ComponentPropsWithoutRef<'select'> {
  fullWidth?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ fullWidth, className, children, ...props }, ref): JSX.Element => {
    const useFullWidth = fullWidth ?? !hasCustomWidthClass(className);

    return (
      <span className={useFullWidth ? 'grid w-full' : 'inline-grid'}>
        <select
          ref={ref}
          className={`${useFullWidth ? 'w-full ' : ''}${inputBaseClasses} col-start-1 row-start-1 cursor-pointer pr-8 ${className ?? ''}`}
          {...props}
        >
          {children}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="currentColor"
          className="pointer-events-none col-start-1 row-start-1 mr-2 size-4 self-center justify-self-end text-gray-500 dark:text-gray-400"
        >
          <path
            fillRule="evenodd"
            d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </span>
    );
  }
);

Select.displayName = 'Select';
