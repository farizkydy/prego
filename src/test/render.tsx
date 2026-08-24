import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';

export function renderView(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  return render(<main>{ui}</main>, options);
}

export function Main({ children }: { children: ReactNode }) {
  return <main>{children}</main>;
}
