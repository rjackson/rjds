export const hasCustomWidthClass = (className?: string): boolean =>
  Boolean(
    className &&
    className
      .split(/\s+/)
      .some(
        (token) =>
          token !== 'w-full' &&
          (token.startsWith('w-') || token.startsWith('size-'))
      )
  );
