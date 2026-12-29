import { forwardRef, type JSX } from 'react';
import type * as React from 'react';

const checkboxInputClasses = `
size-4
cursor-pointer
rounded-sm
accent-indigo-500

focus:outline-hidden
focus-visible:ring-3
focus-visible:ring-indigo-500
focus-visible:ring-offset-1

disabled:cursor-not-allowed

dark:accent-fuchsia-500
dark:focus-visible:ring-fuchsia-500
dark:focus-visible:ring-offset-gray-900
`;

export interface CheckboxProps extends Omit<
  React.ComponentPropsWithoutRef<'input'>,
  'type'
> {
  label?: React.ReactNode;
  children?: React.ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, children, className, disabled, ...props }, ref): JSX.Element => {
    const content = children ?? label;

    if (content == null) {
      return (
        <input
          ref={ref}
          type="checkbox"
          disabled={disabled}
          className={`${checkboxInputClasses} ${className ?? ''}`}
          {...props}
        />
      );
    }

    return (
      <label
        className={`inline-flex items-center gap-2 select-none ${
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
        } ${className ?? ''}`}
      >
        <input
          ref={ref}
          type="checkbox"
          disabled={disabled}
          className={checkboxInputClasses}
          {...props}
        />
        <span>{content}</span>
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
