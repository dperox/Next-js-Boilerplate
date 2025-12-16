'use client';

import { Bell, Menu, Mic, Search, X } from 'lucide-react';
import Link from 'next/link';
import * as React from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/libs/utils';

type HeaderProps = {
  onMenuToggle: () => void;
};

export function Header({ onMenuToggle }: HeaderProps) {
  const [isSearchFocused, setIsSearchFocused] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-lg">
      {/* Left section */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="size-10 shrink-0 lg:hidden"
          onClick={onMenuToggle}
        >
          <Menu className="size-5" />
        </Button>

        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <svg
              className="size-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
              />
            </svg>
          </div>
          <span className="hidden text-xl font-bold sm:inline-block">
            <span className="text-primary">Video</span>
            <span>Cast</span>
          </span>
        </Link>
      </div>

      {/* Search section */}
      <div
        className={cn(
          'mx-auto flex max-w-2xl flex-1 items-center transition-all',
          isSearchFocused ? 'scale-105' : '',
        )}
      >
        <div className="relative flex flex-1">
          <Input
            type="search"
            placeholder="Search podcasts, channels, episodes..."
            className={cn(
              'h-10 rounded-l-full rounded-r-none border-r-0 bg-muted/50 pl-4 pr-10 transition-all focus-visible:ring-2',
              isSearchFocused && 'bg-background shadow-md',
            )}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-1/2 right-1 size-8 -translate-y-1/2"
              onClick={() => setSearchQuery('')}
            >
              <X className="size-4" />
            </Button>
          )}
        </div>
        <Button
          variant="secondary"
          size="icon"
          className="size-10 rounded-l-none rounded-r-full border border-l-0 border-input"
        >
          <Search className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="ml-2 hidden size-10 rounded-full bg-muted/50 md:flex"
        >
          <Mic className="size-4" />
        </Button>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-1 sm:gap-2">
        <ThemeToggle />

        <Button variant="ghost" size="icon" className="relative size-9">
          <Bell className="size-5" />
          <Badge className="absolute -top-1 -right-1 flex size-5 items-center justify-center p-0 text-[10px]">
            5
          </Badge>
        </Button>

        <Button variant="ghost" size="sm" className="ml-2 gap-2 px-2">
          <Avatar className="size-8">
            <AvatarImage src="https://i.pravatar.cc/150?u=user" alt="User" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <span className="hidden text-sm font-medium lg:inline-block">John Doe</span>
        </Button>
      </div>
    </header>
  );
}
