'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/libs/utils';

type CategoryPillProps = {
  name: string;
  isActive?: boolean;
  onClick?: () => void;
};

export function CategoryPill({ name, isActive = false, onClick }: CategoryPillProps) {
  return (
    <Button
      variant={isActive ? 'default' : 'secondary'}
      size="sm"
      className={cn(
        'h-8 shrink-0 rounded-lg px-3 text-sm font-medium transition-all',
        isActive && 'shadow-md',
      )}
      onClick={onClick}
    >
      {name}
    </Button>
  );
}

type CategoriesRowProps = {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

export function CategoriesRow({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoriesRowProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map(category => (
        <CategoryPill
          key={category}
          name={category}
          isActive={activeCategory === category}
          onClick={() => onCategoryChange(category)}
        />
      ))}
    </div>
  );
}
