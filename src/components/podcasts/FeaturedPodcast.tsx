'use client';

import { Clock, Play, Plus, Share2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type FeaturedPodcastProps = {
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  views: string;
  category: string;
  channel: {
    name: string;
    avatar: string;
    subscribers: string;
  };
  isNew?: boolean;
  onPlay?: () => void;
};

export function FeaturedPodcast({
  title,
  description,
  thumbnail,
  duration,
  views,
  category,
  channel,
  isNew = false,
  onPlay,
}: FeaturedPodcastProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/20 via-primary/10 to-transparent">
      <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
        {/* Content */}
        <div className="flex flex-col justify-center p-6 md:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">{category}</Badge>
            {isNew && (
              <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500">
                New Episode
              </Badge>
            )}
          </div>

          <h1 className="mt-4 text-2xl leading-tight font-bold md:text-3xl lg:text-4xl">
            {title}
          </h1>

          <p className="mt-3 line-clamp-3 text-muted-foreground md:text-lg">
            {description}
          </p>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Avatar className="size-10 border-2 border-primary/20">
                <AvatarImage src={channel.avatar} alt={channel.name} />
                <AvatarFallback>
                  {channel.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">{channel.name}</p>
                <p className="text-xs text-muted-foreground">
                  {channel.subscribers}
                  {' '}
                  subscribers
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="size-4" />
              {duration}
            </span>
            <span>•</span>
            <span>
              {views}
              {' '}
              views
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" className="gap-2 rounded-full px-6" onClick={onPlay}>
              <Play className="size-5 fill-current" />
              Watch Now
            </Button>
            <Button size="lg" variant="secondary" className="gap-2 rounded-full px-6">
              <Plus className="size-5" />
              Add to Library
            </Button>
            <Button size="lg" variant="ghost" className="size-10 rounded-full p-0">
              <Share2 className="size-5" />
            </Button>
          </div>
        </div>

        {/* Thumbnail */}
        <div className="relative aspect-video md:aspect-auto md:h-full">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent md:bg-gradient-to-t" />
          {/* eslint-disable-next-line next/no-img-element */}
          <img
            src={thumbnail}
            alt={title}
            className="size-full object-cover"
          />

          {/* Play button overlay */}
          <button
            type="button"
            className="group absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary/90 text-primary-foreground backdrop-blur-sm transition-transform hover:scale-110"
            onClick={onPlay}
          >
            <Play className="size-8 translate-x-0.5 fill-current" />
          </button>
        </div>
      </div>
    </div>
  );
}
