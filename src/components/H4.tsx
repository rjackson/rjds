import type * as React from 'react';
import type { JSX } from 'react';

export interface H4Props extends React.ComponentPropsWithoutRef<'h4'> {
  align?: 'center' | 'left';
}

export const H4 = ({
  align = 'center',
  className,
  children,
  ...props
}: H4Props): JSX.Element => {
  return (
    <h4
      className={`
        text-base
        font-semibold
        ${align === 'left' ? 'text-left' : 'text-center'}
        text-gray-600

        dark:text-gray-300

        ${className ?? ''}
    `}
      {...props}
    >
      {children}
    </h4>
  );
};
