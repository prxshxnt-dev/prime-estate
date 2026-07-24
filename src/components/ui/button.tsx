import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
const button = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 active:scale-[.98]',
  {
    variants: {
      variant: {
        primary: 'bg-brand text-brand-fg hover:shadow-glow hover:-translate-y-0.5',
        accent: 'bg-accent text-black hover:brightness-110 hover:-translate-y-0.5',
        outline: 'border border-border bg-transparent hover:bg-card hover:border-accent/50',
        ghost: 'hover:bg-card', link: 'underline-offset-4 hover:underline text-accent',
      },
      size: { sm: 'h-9 px-4', md: 'h-11 px-6', lg: 'h-13 px-8 text-base py-3.5', icon: 'h-10 w-10' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(button({ variant, size }), className)} {...props} />
  ),
);
Button.displayName = 'Button';
