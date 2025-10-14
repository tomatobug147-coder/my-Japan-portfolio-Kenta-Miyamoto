import { Button as BaseButton } from './button';
import { forwardRef } from 'react';
import type { ButtonProps } from './button';

export const HeroButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseButton
        ref={ref}
        className={`bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:opacity-90 glow-primary transition-all duration-300 ${className}`}
        {...props}
      />
    );
  }
);

HeroButton.displayName = 'HeroButton';

export const GhostGlowButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseButton
        ref={ref}
        variant="outline"
        className={`border-primary/50 text-primary hover:bg-primary/10 hover:glow-primary transition-all duration-300 ${className}`}
        {...props}
      />
    );
  }
);

GhostGlowButton.displayName = 'GhostGlowButton';
