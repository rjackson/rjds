import type * as React from 'react';
import type { JSX } from 'react';

interface SingleColumnLayoutProps extends React.ComponentPropsWithoutRef<'div'> {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: string;
  children: React.ReactNode;
}

const SingleColumnLayout = ({
  header,
  footer,
  maxWidth = 'max-w-3xl',
  children,
  className = '',
  ...props
}: SingleColumnLayoutProps): JSX.Element => {
  return (
    <div
      className={`
      flex
      flex-col
      items-center
      w-screen
      h-screen
      space-y-4
      overflow-auto
      text-lg

      text-gray-900
      bg-gray-50

      dark:text-gray-50
      dark:bg-gray-900
      ${className ?? ''}
    `}
      {...props}
    >
      {header}
      <div
        className={`
        flex
        flex-col
        w-full
        ${maxWidth}
        space-y-2
      `}
      >
        {children}
      </div>
      {footer}
    </div>
  );
};

export type { SingleColumnLayoutProps };
export { SingleColumnLayout };
