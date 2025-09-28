import * as React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const base = 'inline-flex items-center justify-center rounded transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-600 disabled:opacity-50 disabled:cursor-not-allowed';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-copper-600 text-white hover:bg-copper-700 shadow-soft',
  secondary: 'border border-indigo-900 text-indigo-900 hover:bg-indigo-900 hover:text-white',
  ghost: 'text-indigo-900 hover:bg-slate-300/30',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-4 text-[15px]',
  lg: 'h-12 px-6 text-base',
};

export function Button({ className = '', variant = 'primary', size = 'md', ...props }: ButtonProps) {
  const cn = [base, variants[variant], sizes[size], className].filter(Boolean).join(' ');
  return <button className={cn} {...props} />;
}

