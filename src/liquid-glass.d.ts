declare module '@sohumsuthar/liquid-glass' {
  import type { ComponentType, ReactNode } from 'react';

  export const LiquidGlass: ComponentType<{
    children: ReactNode;
    className?: string;
    variant?: 'regular' | 'clear';
    lens?: boolean;
    lensOptions?: {
      bezel?: number;
      radius?: number;
      dispersion?: boolean;
    };
  }>;
}
