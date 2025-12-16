'use client';

import { Clock, Eye, Play } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export type VideoCardProps = {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  date: string;
  channel: {
    name: string;
    avatar: string;
    verified?: boolean;
  };
  category?: string;
  isLive?: boolean;
  progress?: number;
  onClick?: () => void;
};

export function VideoCard({
  title,
  thumbnail,
  duration,
  views,
  date,
  channel,
  category,
  isLive = false,
  progress,
  onClick,
}: VideoCardProps) {
  return (
    <Card
      className="group cursor-pointer overflow-hidden border-0 bg-transparent shadow-none transition-all hover:scale-[1.02]"
      onClick={onClick}
    >
      <div className="relative aspect-video overflow-hidden rounded-xl">
        {/* eslint-disable-next-line next/no-img-element */}
        <img
          src={thumbnail}
          alt={title}
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

        {/* Play button on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
          <div className="flex size-14 items-center justify-center rounded-full bg-primary/90 text-primary-foreground backdrop-blur-sm">
            <Play className="size-6 fill-current" />
          </div>
        </div>

        {/* Duration badge */}
        <div className="absolute right-2 bottom-2 flex items-center gap-1 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
          <Clock className="size-3" />
          {duration}
        </div>

        {/* Live badge */}
        {isLive && (
          <Badge className="absolute top-2 left-2 bg-red-600 text-white hover:bg-red-600">
            <span className="mr-1 size-2 animate-pulse rounded-full bg-white" />
            LIVE
          </Badge>
        )}

        {/* Category badge */}
        {category && !isLive && (
          <Badge
            variant="secondary"
            className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm"
          >
            {category}
          </Badge>
        )}

        {/* Progress bar */}
        {progress !== undefined && progress > 0 && (
          <div className="absolute bottom-0 left-0 h-1 w-full bg-white/30">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      <CardContent className="px-0 py-3">
        <div className="flex gap-3">
          <Avatar className="size-9 shrink-0">
            <AvatarImage src={channel.avatar} alt={channel.name} />
            <AvatarFallback className="bg-primary/10 text-xs">
              {channel.name.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 text-sm leading-tight font-semibold text-foreground group-hover:text-primary">
              {title}
            </h3>

            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <span className="truncate">{channel.name}</span>
              {channel.verified && (
                <svg
                  className="size-3.5 shrink-0 text-primary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              )}
            </div>

            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Eye className="size-3" />
                {views}
              </span>
              <span>•</span>
              <span>{date}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
