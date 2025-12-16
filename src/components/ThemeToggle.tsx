'use client';

import { Moon, Palette, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const themeColors = [
  { name: 'purple', label: 'Purple', class: 'bg-violet-500' },
  { name: 'blue', label: 'Blue', class: 'bg-blue-500' },
  { name: 'green', label: 'Green', class: 'bg-green-500' },
  { name: 'red', label: 'Red', class: 'bg-red-500' },
  { name: 'orange', label: 'Orange', class: 'bg-orange-500' },
  { name: 'yellow', label: 'Yellow', class: 'bg-yellow-500' },
  { name: 'rose', label: 'Rose', class: 'bg-rose-500' },
];

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [colorTheme, setColorTheme] = React.useState<string>('purple');
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (mounted) {
      const storedColor = localStorage.getItem('color-theme') || 'purple';
      setColorTheme(storedColor);
      document.documentElement.setAttribute('data-theme', storedColor);
    }
  }, [mounted]);

  const handleColorChange = (color: string) => {
    setColorTheme(color);
    localStorage.setItem('color-theme', color);
    document.documentElement.setAttribute('data-theme', color);
  };

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="size-9">
        <Sun className="size-4" />
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {/* Theme Mode Toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        className="size-9"
      >
        <Sun className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        <span className="sr-only">Toggle theme</span>
      </Button>

      {/* Color Theme Selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="size-9">
            <Palette className="size-4" />
            <span className="sr-only">Select color theme</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuLabel>Theme Color</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {themeColors.map(color => (
            <DropdownMenuItem
              key={color.name}
              onClick={() => handleColorChange(color.name)}
              className="flex cursor-pointer items-center gap-2"
            >
              <div className={`size-4 rounded-full ${color.class}`} />
              <span>{color.label}</span>
              {colorTheme === color.name && (
                <span className="ml-auto text-xs">✓</span>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
