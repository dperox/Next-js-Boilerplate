'use client';

import { Clock, MoreVertical, Play } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/libs/utils';

export type Episode = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  date: string;
  episodeNumber?: number;
  isNew?: boolean;
  isPlaying?: boolean;
};

type EpisodeListProps = {
  episodes: Episode[];
  showNumber?: boolean;
  onPlay?: (episode: Episode) => void;
};

export function EpisodeList({ episodes, showNumber = true, onPlay }: EpisodeListProps) {
  return (
    <div className="space-y-2">
      {episodes.map((episode, index) => (
        <div
          key={episode.id}
          className={cn(
            'group flex gap-3 rounded-lg p-3 transition-colors hover:bg-muted/50',
            episode.isPlaying && 'bg-primary/5',
          )}
        >
          {/* Number */}
          {showNumber && (
            <div className="flex w-8 shrink-0 items-center justify-center">
              {episode.isPlaying
                ? (
                    <div className="flex gap-0.5">
                      <span className="h-3 w-0.5 animate-pulse bg-primary" />
                      <span className="h-4 w-0.5 animate-pulse bg-primary" style={{ animationDelay: '0.2s' }} />
                      <span className="h-2 w-0.5 animate-pulse bg-primary" style={{ animationDelay: '0.4s' }} />
                    </div>
                  )
                : (
                    <span className="text-lg font-medium text-muted-foreground">
                      {episode.episodeNumber ?? index + 1}
                    </span>
                  )}
            </div>
          )}

          {/* Thumbnail */}
          <div className="relative aspect-video w-40 shrink-0 overflow-hidden rounded-lg">
            {/* eslint-disable-next-line next/no-img-element */}
            <img
              src={episode.thumbnail}
              alt={episode.title}
              className="size-full object-cover transition-transform group-hover:scale-105"
            />
            <button
              type="button"
              className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100"
              onClick={() => onPlay?.(episode)}
            >
              <div className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Play className="size-4 fill-current" />
              </div>
            </button>
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="truncate font-semibold group-hover:text-primary">
                    {episode.title}
                  </h4>
                  {episode.isNew && (
                    <Badge variant="secondary" className="shrink-0 bg-primary/10 text-primary">
                      New
                    </Badge>
                  )}
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {episode.description}
                </p>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 shrink-0 opacity-0 group-hover:opacity-100"
                  >
                    <MoreVertical className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Add to Queue</DropdownMenuItem>
                  <DropdownMenuItem>Save to Library</DropdownMenuItem>
                  <DropdownMenuItem>Share</DropdownMenuItem>
                  <DropdownMenuItem>Download</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="size-3" />
                {episode.duration}
              </span>
              <span>•</span>
              <span>{episode.date}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
