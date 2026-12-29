import type * as React from 'react';
import type { JSX } from 'react';

export interface H3Props extends React.ComponentPropsWithoutRef<'h3'> {
  align?: 'center' | 'left';
}

export const H3 = ({
  align = 'center',
  className,
  children,
  ...props
}: H3Props): JSX.Element => {
  return (
    <h3
      className={`
        text-lg
        font-semibold
        ${align === 'left' ? 'text-left' : 'text-center'}
        text-gray-600

        dark:text-gray-300

        ${className ?? ''}
    `}
      {...props}
    >
      {children}
    </h3>
  );
};
