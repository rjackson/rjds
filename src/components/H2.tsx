import type * as React from 'react';
import type { JSX } from 'react';

export interface H2Props extends React.ComponentPropsWithoutRef<'h2'> {
  align?: 'center' | 'left';
}

export const H2 = ({
  align = 'center',
  className,
  children,
  ...props
}: H2Props): JSX.Element => {
  return (
    <h2
      className={`
        text-2xl
        font-semibold
        ${align === 'left' ? 'text-left' : 'text-center'}
        text-gray-600

        dark:text-gray-300

        ${className ?? ''}
    `}
      {...props}
    >
      {children}
    </h2>
  );
};
