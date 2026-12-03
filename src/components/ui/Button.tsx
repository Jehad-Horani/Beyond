import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'gold' | 'navy' | 'outline-navy' | 'outline-light';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  gold: 'bg-[#F9C52B] text-[#071B46] hover:bg-[#E5B21B] font-semibold border border-[#F9C52B]',
  navy: 'bg-[#071B46] text-white hover:bg-[#102754] font-semibold border border-[#071B46]',
  'outline-navy':
    'bg-transparent text-[#071B46] border border-[#071B46]/30 hover:border-[#071B46] hover:bg-[#071B46] hover:text-white font-semibold',
  'outline-light':
    'bg-transparent text-white border border-white/35 hover:border-[#F9C52B] hover:text-[#F9C52B] font-semibold',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs tracking-wide',
  md: 'min-h-[46px] px-6 py-2.5 text-sm',
  lg: 'min-h-[52px] px-8 py-3 text-sm sm:text-base',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-sm whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed';

type ActionButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type LinkButtonProps = SharedProps & {
  to: string;
  href?: never;
  onClick?: () => void;
};

type ExternalButtonProps = SharedProps & {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
};

export function Button(props: ActionButtonProps | LinkButtonProps | ExternalButtonProps) {
  const { variant = 'gold', size = 'md', className = '', children } = props;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel ?? (props.target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    type = 'button',
    ...rest
  } = props as ActionButtonProps;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
