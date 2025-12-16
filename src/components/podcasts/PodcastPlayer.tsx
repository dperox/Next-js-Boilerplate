'use client';

import {
  ChevronDown,
  ChevronUp,
  Heart,
  ListMusic,
  Pause,
  Play,
  Repeat,
  Share2,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import * as React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/libs/utils';

type PodcastPlayerProps = {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  currentEpisode?: {
    title: string;
    thumbnail: string;
    channel: {
      name: string;
      avatar: string;
    };
  };
  onPlayPause: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onMuteToggle: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  onShuffle?: () => void;
  onRepeat?: () => void;
};

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function PodcastPlayer({
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  currentEpisode,
  onPlayPause,
  onSeek,
  onVolumeChange,
  onMuteToggle,
  onNext,
  onPrevious,
  onShuffle,
  onRepeat,
}: PodcastPlayerProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [isLiked, setIsLiked] = React.useState(false);

  if (!currentEpisode) {
    return null;
  }

  return (
    <>
      {/* Mini Player - Always visible at bottom */}
      <div
        className={cn(
          'fixed inset-x-0 bottom-0 z-50 border-t bg-background/95 backdrop-blur-lg transition-all duration-300',
          isExpanded ? 'translate-y-full' : 'translate-y-0',
        )}
      >
        <div className="mx-auto flex max-w-screen-2xl items-center gap-4 px-4 py-2">
          {/* Episode Info */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              className="relative size-12 shrink-0 cursor-pointer overflow-hidden rounded-lg shadow-lg"
              onClick={() => setIsExpanded(true)}
            >
              {/* eslint-disable-next-line next/no-img-element */}
              <img
                src={currentEpisode.thumbnail}
                alt={currentEpisode.title}
                className="size-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <ChevronUp className="size-5 text-white" />
              </div>
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{currentEpisode.title}</p>
              <p className="truncate text-xs text-muted-foreground">
                {currentEpisode.channel.name}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="hidden size-8 sm:flex"
              onClick={onPrevious}
            >
              <SkipBack className="size-4" />
            </Button>
            <Button
              variant="default"
              size="icon"
              className="size-10 rounded-full"
              onClick={onPlayPause}
            >
              {isPlaying
                ? (
                    <Pause className="size-5 fill-current" />
                  )
                : (
                    <Play className="size-5 translate-x-0.5 fill-current" />
                  )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden size-8 sm:flex"
              onClick={onNext}
            >
              <SkipForward className="size-4" />
            </Button>
          </div>

          {/* Progress */}
          <div className="hidden flex-1 items-center gap-3 md:flex">
            <span className="w-10 text-right text-xs text-muted-foreground">
              {formatTime(currentTime)}
            </span>
            <Slider
              value={[currentTime]}
              max={duration}
              onValueChange={([val]) => onSeek(val ?? 0)}
              className="flex-1"
            />
            <span className="w-10 text-xs text-muted-foreground">
              {formatTime(duration)}
            </span>
          </div>

          {/* Volume - Desktop only */}
          <div className="hidden items-center gap-2 lg:flex">
            <Button variant="ghost" size="icon" className="size-8" onClick={onMuteToggle}>
              {isMuted
                ? (
                    <VolumeX className="size-4" />
                  )
                : (
                    <Volume2 className="size-4" />
                  )}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]}
              max={100}
              onValueChange={([val]) => onVolumeChange(val ?? 50)}
              className="w-24"
            />
          </div>

          {/* Extra controls */}
          <div className="hidden items-center gap-1 xl:flex">
            <Button
              variant="ghost"
              size="icon"
              className={cn('size-8', isLiked && 'text-red-500')}
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart className={cn('size-4', isLiked && 'fill-current')} />
            </Button>
            <Button variant="ghost" size="icon" className="size-8">
              <ListMusic className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Expanded Player - Full screen */}
      <div
        className={cn(
          'fixed inset-0 z-50 flex flex-col bg-gradient-to-b from-primary/20 to-background backdrop-blur-xl transition-all duration-500',
          isExpanded ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0',
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4">
          <Button
            variant="ghost"
            size="icon"
            className="size-10"
            onClick={() => setIsExpanded(false)}
          >
            <ChevronDown className="size-6" />
          </Button>
          <span className="text-sm font-medium">Now Playing</span>
          <Button variant="ghost" size="icon" className="size-10">
            <Share2 className="size-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col items-center justify-center px-8">
          {/* Thumbnail */}
          <div className="aspect-square w-full max-w-sm overflow-hidden rounded-2xl shadow-2xl">
            {/* eslint-disable-next-line next/no-img-element */}
            <img
              src={currentEpisode.thumbnail}
              alt={currentEpisode.title}
              className="size-full object-cover"
            />
          </div>

          {/* Episode info */}
          <div className="mt-8 w-full max-w-sm text-center">
            <h2 className="text-xl font-bold">{currentEpisode.title}</h2>
            <div className="mt-2 flex items-center justify-center gap-2">
              <Avatar className="size-6">
                <AvatarImage
                  src={currentEpisode.channel.avatar}
                  alt={currentEpisode.channel.name}
                />
                <AvatarFallback className="text-[10px]">
                  {currentEpisode.channel.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground">
                {currentEpisode.channel.name}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-8 w-full max-w-sm">
            <Slider
              value={[currentTime]}
              max={duration}
              onValueChange={([val]) => onSeek(val ?? 0)}
              className="w-full"
            />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <Button variant="ghost" size="icon" className="size-10" onClick={onShuffle}>
              <Shuffle className="size-5" />
            </Button>
            <Button variant="ghost" size="icon" className="size-12" onClick={onPrevious}>
              <SkipBack className="size-6" />
            </Button>
            <Button
              variant="default"
              size="icon"
              className="size-16 rounded-full"
              onClick={onPlayPause}
            >
              {isPlaying
                ? (
                    <Pause className="size-8 fill-current" />
                  )
                : (
                    <Play className="size-8 translate-x-0.5 fill-current" />
                  )}
            </Button>
            <Button variant="ghost" size="icon" className="size-12" onClick={onNext}>
              <SkipForward className="size-6" />
            </Button>
            <Button variant="ghost" size="icon" className="size-10" onClick={onRepeat}>
              <Repeat className="size-5" />
            </Button>
          </div>

          {/* Volume */}
          <div className="mt-6 flex w-full max-w-xs items-center gap-3">
            <Button variant="ghost" size="icon" className="size-8" onClick={onMuteToggle}>
              {isMuted
                ? (
                    <VolumeX className="size-5" />
                  )
                : (
                    <Volume2 className="size-5" />
                  )}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]}
              max={100}
              onValueChange={([val]) => onVolumeChange(val ?? 50)}
              className="flex-1"
            />
          </div>
        </div>
      </div>
    </>
  );
}
