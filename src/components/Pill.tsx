import type * as React from 'react';
import type { JSX } from 'react';

export type PillProps = React.ComponentPropsWithoutRef<'span'>;

const colorValuePattern =
  '(?:transparent|black|white|current|inherit|\\[|[a-z]+-\\d)';
const lightBgRe = new RegExp(`^bg-${colorValuePattern}`);
const darkBgRe = new RegExp(`^dark:bg-${colorValuePattern}`);
const lightTextRe = new RegExp(`^text-${colorValuePattern}`);
const darkTextRe = new RegExp(`^dark:text-${colorValuePattern}`);

export const Pill = ({
  className,
  children,
  ...props
}: PillProps): JSX.Element => {
  const tokens = className ? className.split(/\s+/) : [];
  const hasLightBg = tokens.some((token) => lightBgRe.test(token));
  const hasDarkBg = tokens.some((token) => darkBgRe.test(token));
  const hasLightText = tokens.some((token) => lightTextRe.test(token));
  const hasDarkText = tokens.some((token) => darkTextRe.test(token));

  const colors = [
    !hasLightBg && 'bg-indigo-100',
    !hasLightBg && !hasDarkBg && 'dark:bg-fuchsia-100',
    !hasLightText && 'text-indigo-900',
    !hasLightText && !hasDarkText && 'dark:text-fuchsia-900',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${colors} ${className ?? ''}`}
      {...props}
    >
      {children}
    </span>
  );
};
