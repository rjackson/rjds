import type * as React from 'react';
import type { JSX } from 'react';

export const segmentedControlClasses =
  'rounded-lg bg-gray-200 p-1 dark:bg-gray-800';

const segmentedControlItemBaseClasses =
  'flex-1 cursor-pointer rounded-md px-3 py-1.5 text-center text-sm font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-fuchsia-500';

const segmentedControlItemActiveClasses =
  'bg-white text-gray-900 shadow-sm dark:bg-gray-600 dark:text-gray-50';

const segmentedControlItemInactiveClasses =
  'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-50';

export const segmentedControlItemClasses = (
  active: boolean,
  className?: string
): string =>
  `${segmentedControlItemBaseClasses} ${
    active
      ? segmentedControlItemActiveClasses
      : segmentedControlItemInactiveClasses
  } ${className ?? ''}`.trim();

type SegmentedControlDivProps = React.ComponentPropsWithoutRef<'div'> & {
  as?: 'div';
  fullWidth?: boolean;
};

type SegmentedControlNavProps = React.ComponentPropsWithoutRef<'nav'> & {
  as: 'nav';
  fullWidth?: boolean;
};

export type SegmentedControlProps =
  SegmentedControlDivProps | SegmentedControlNavProps;

export const SegmentedControl = ({
  as,
  fullWidth,
  className,
  children,
  ...props
}: SegmentedControlProps): JSX.Element => {
  const Component = as === 'nav' ? 'nav' : 'div';
  const layoutClass =
    fullWidth === true
      ? 'flex w-full'
      : fullWidth === false
        ? 'inline-flex'
        : 'flex';

  return (
    <Component
      className={`${layoutClass} gap-1 ${segmentedControlClasses} ${className ?? ''}`}
      {...props}
    >
      {children}
    </Component>
  );
};

interface SegmentedControlItemBaseProps {
  active?: boolean;
  className?: string;
}

type SegmentedControlButtonProps = SegmentedControlItemBaseProps &
  React.ComponentPropsWithoutRef<'button'> & {
    as?: 'button';
    render?: never;
  };

type SegmentedControlAnchorProps = SegmentedControlItemBaseProps &
  React.ComponentPropsWithoutRef<'a'> & {
    as: 'a';
    render?: never;
  };

type SegmentedControlRenderProps = SegmentedControlItemBaseProps & {
  as?: never;
  children?: React.ReactNode;
  render: (props: {
    className: string;
    children?: React.ReactNode;
    'aria-current'?: 'page';
  }) => JSX.Element;
};

export type SegmentedControlItemProps =
  | SegmentedControlButtonProps
  | SegmentedControlAnchorProps
  | SegmentedControlRenderProps;

export const SegmentedControlItem = (
  props: SegmentedControlItemProps
): JSX.Element => {
  const active = Boolean(props.active);
  const combinedClassName = segmentedControlItemClasses(
    active,
    props.className
  );

  if ('render' in props && props.render) {
    return props.render({
      className: combinedClassName,
      children: props.children,
      'aria-current': active ? 'page' : undefined,
    });
  }

  if (props.as === 'a') {
    const {
      as: _as,
      active: _active,
      className: _className,
      children,
      'aria-current': ariaCurrent,
      ...anchorProps
    } = props;
    void _as;
    void _active;
    void _className;

    return (
      <a
        className={combinedClassName}
        aria-current={ariaCurrent ?? (active ? 'page' : undefined)}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const {
    as: _as,
    active: _active,
    className: _className,
    children,
    type = 'button',
    role,
    'aria-pressed': ariaPressed,
    'aria-selected': ariaSelected,
    ...buttonProps
  } = props;
  void _as;
  void _active;
  void _className;

  return (
    <button
      type={type}
      role={role}
      className={combinedClassName}
      aria-pressed={role === 'tab' ? ariaPressed : (ariaPressed ?? active)}
      aria-selected={role === 'tab' ? (ariaSelected ?? active) : ariaSelected}
      {...buttonProps}
    >
      {children}
    </button>
  );
};
