import { forwardRef, type JSX } from 'react';
import type * as React from 'react';
import { inputBaseClasses } from './Input';
import { hasCustomWidthClass } from './inputWidth';

export interface TextareaProps extends React.ComponentPropsWithoutRef<'textarea'> {
  fullWidth?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ fullWidth, className, ...props }, ref): JSX.Element => {
    const useFullWidth = fullWidth ?? !hasCustomWidthClass(className);

    return (
      <textarea
        ref={ref}
        className={`${useFullWidth ? 'w-full ' : ''}${inputBaseClasses} ${className ?? ''}`}
        {...props}
      />
    );
  }
);

Textarea.displayName = 'Textarea';
