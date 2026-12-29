import type * as React from 'react';
import type { JSX } from 'react';

export interface H5Props extends React.ComponentPropsWithoutRef<'h5'> {
  align?: 'center' | 'left';
}

export const H5 = ({
  align = 'center',
  className,
  children,
  ...props
}: H5Props): JSX.Element => {
  return (
    <h5
      className={`
        text-sm
        font-semibold
        ${align === 'left' ? 'text-left' : 'text-center'}
        text-gray-600

        dark:text-gray-300

        ${className ?? ''}
    `}
      {...props}
    >
      {children}
    </h5>
  );
};
