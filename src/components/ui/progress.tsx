'use client';

import * as React from 'react';
import { cn } from '@/libs/utils';

type ProgressProps = {
  value?: number;
  max?: number;
} & React.HTMLAttributes<HTMLDivElement>;

const Progress = ({ ref, className, value = 0, max = 100, ...props }: ProgressProps & { ref?: React.RefObject<HTMLDivElement | null> }) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div
      ref={ref}
      className={cn(
        'relative h-2 w-full overflow-hidden rounded-full bg-primary/20',
        className,
      )}
      {...props}
    >
      <div
        className="h-full bg-primary transition-all duration-300 ease-in-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};
Progress.displayName = 'Progress';

export { Progress };
