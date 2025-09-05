
import { ReactNode } from 'react';

interface FormGridContainerProps {
  children: ReactNode;
}

export function FormGridContainer({ children }: FormGridContainerProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
      {children}
    </div>
  );
}
