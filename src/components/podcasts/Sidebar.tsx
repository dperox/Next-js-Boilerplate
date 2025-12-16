'use client';

import {
  Bookmark,
  Clock,
  Compass,
  Flame,
  History,
  Home,
  ListVideo,
  Mic2,
  Radio,
  Settings,
  ThumbsUp,
  TrendingUp,
  Tv,
  Users,
} from 'lucide-react';
import * as React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/libs/utils';

type SidebarProps = {
  isOpen: boolean;
  onClose?: () => void;
};

type NavItemProps = {
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
  badge?: number;
  onClick?: () => void;
};

function NavItem({ icon: Icon, label, isActive, badge, onClick }: NavItemProps) {
  return (
    <Button
      variant="ghost"
      className={cn(
        'w-full justify-start gap-4 px-3 py-2.5 text-sm font-medium',
        isActive && 'bg-primary/10 text-primary',
      )}
      onClick={onClick}
    >
      <Icon className="size-5" />
      <span className="flex-1 truncate text-left">{label}</span>
      {badge !== undefined && badge > 0 && (
        <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
          {badge > 99 ? '99+' : badge}
        </span>
      )}
    </Button>
  );
}

const subscriptions = [
  { name: 'Tech Talks Daily', avatar: 'https://i.pravatar.cc/150?u=tech', isLive: true },
  { name: 'The Creative Mind', avatar: 'https://i.pravatar.cc/150?u=creative', isLive: false },
  { name: 'Business Insider', avatar: 'https://i.pravatar.cc/150?u=business', isLive: false },
  { name: 'Science Explained', avatar: 'https://i.pravatar.cc/150?u=science', isLive: true },
  { name: 'History Deep Dive', avatar: 'https://i.pravatar.cc/150?u=history', isLive: false },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [activeItem, setActiveItem] = React.useState('home');

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-background transition-transform duration-300 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <ScrollArea className="flex-1 px-2 py-4">
          {/* Main Navigation */}
          <div className="space-y-1">
            <NavItem
              icon={Home}
              label="Home"
              isActive={activeItem === 'home'}
              onClick={() => setActiveItem('home')}
            />
            <NavItem
              icon={Compass}
              label="Discover"
              isActive={activeItem === 'discover'}
              onClick={() => setActiveItem('discover')}
            />
            <NavItem
              icon={TrendingUp}
              label="Trending"
              isActive={activeItem === 'trending'}
              onClick={() => setActiveItem('trending')}
            />
            <NavItem
              icon={Radio}
              label="Live"
              isActive={activeItem === 'live'}
              badge={3}
              onClick={() => setActiveItem('live')}
            />
          </div>

          <Separator className="my-4" />

          {/* Library */}
          <div className="mb-2 px-3">
            <h4 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Library
            </h4>
          </div>
          <div className="space-y-1">
            <NavItem
              icon={History}
              label="History"
              isActive={activeItem === 'history'}
              onClick={() => setActiveItem('history')}
            />
            <NavItem
              icon={Clock}
              label="Watch Later"
              isActive={activeItem === 'watch-later'}
              badge={12}
              onClick={() => setActiveItem('watch-later')}
            />
            <NavItem
              icon={ThumbsUp}
              label="Liked Videos"
              isActive={activeItem === 'liked'}
              onClick={() => setActiveItem('liked')}
            />
            <NavItem
              icon={Bookmark}
              label="Saved"
              isActive={activeItem === 'saved'}
              onClick={() => setActiveItem('saved')}
            />
            <NavItem
              icon={ListVideo}
              label="Playlists"
              isActive={activeItem === 'playlists'}
              onClick={() => setActiveItem('playlists')}
            />
          </div>

          <Separator className="my-4" />

          {/* Subscriptions */}
          <div className="mb-2 px-3">
            <h4 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Subscriptions
            </h4>
          </div>
          <div className="space-y-1">
            {subscriptions.map(sub => (
              <Button
                key={sub.name}
                variant="ghost"
                className="w-full justify-start gap-3 px-3 py-2"
              >
                <div className="relative">
                  <Avatar className="size-7">
                    <AvatarImage src={sub.avatar} alt={sub.name} />
                    <AvatarFallback className="text-[10px]">
                      {sub.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  {sub.isLive && (
                    <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-background bg-red-500" />
                  )}
                </div>
                <span className="flex-1 truncate text-left text-sm">{sub.name}</span>
              </Button>
            ))}
            <Button variant="ghost" className="w-full justify-start gap-3 px-3 py-2 text-primary">
              <Users className="size-5" />
              <span className="text-sm">Show all (24)</span>
            </Button>
          </div>

          <Separator className="my-4" />

          {/* Explore */}
          <div className="mb-2 px-3">
            <h4 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Explore
            </h4>
          </div>
          <div className="space-y-1">
            <NavItem
              icon={Flame}
              label="Popular"
              isActive={activeItem === 'popular'}
              onClick={() => setActiveItem('popular')}
            />
            <NavItem
              icon={Mic2}
              label="Podcasts"
              isActive={activeItem === 'podcasts'}
              onClick={() => setActiveItem('podcasts')}
            />
            <NavItem
              icon={Tv}
              label="Shows"
              isActive={activeItem === 'shows'}
              onClick={() => setActiveItem('shows')}
            />
          </div>

          <Separator className="my-4" />

          {/* Settings */}
          <div className="space-y-1">
            <NavItem
              icon={Settings}
              label="Settings"
              isActive={activeItem === 'settings'}
              onClick={() => setActiveItem('settings')}
            />
          </div>
        </ScrollArea>
      </aside>
    </>
  );
}
