import React from 'react';
import { cn } from '../../lib/utils';

export type Button3DVariant = 'primary' | 'secondary' | 'accent' | 'control' | 'ghost';
export type Button3DSize = 'sm' | 'md' | 'lg' | 'icon';

export interface Button3DProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Button3DVariant;
  size?: Button3DSize;
  isLoading?: boolean;
  children?: React.ReactNode;
}

/**
 * Button3D: Precision-engineered physical tactile button with realistic 3D extrusion,
 * resting elevation, hover rise, and active pressed compression.
 */
export const Button3D = React.forwardRef<HTMLButtonElement, Button3DProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      className,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'px-3 py-1.5 text-xs rounded-lg',
      md: 'px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-xl',
      lg: 'px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-xl',
      icon: 'p-2 rounded-full w-9 h-9 flex items-center justify-center',
    }[size];

    const variantClasses = {
      primary: 'btn-3d-primary',
      secondary: 'btn-3d-secondary',
      accent: 'btn-3d-accent',
      control: 'btn-3d-control',
      ghost: 'btn-3d-ghost',
    }[variant];

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'btn-3d inline-flex items-center justify-center gap-2 select-none font-sans font-semibold cursor-pointer',
          sizeClasses,
          variantClasses,
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button3D.displayName = 'Button3D';
