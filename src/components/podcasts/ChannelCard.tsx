'use client';

import { Bell, Check, Radio } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type ChannelCardProps = {
  id: string;
  name: string;
  avatar: string;
  subscribers: string;
  description: string;
  episodeCount: number;
  isSubscribed?: boolean;
  isLive?: boolean;
  onSubscribe?: () => void;
};

export function ChannelCard({
  name,
  avatar,
  subscribers,
  description,
  episodeCount,
  isSubscribed = false,
  isLive = false,
  onSubscribe,
}: ChannelCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <Avatar className="size-20 border-4 border-background shadow-lg">
              <AvatarImage src={avatar} alt={name} />
              <AvatarFallback className="text-xl">
                {name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {isLive && (
              <Badge className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-red-600 text-white hover:bg-red-600">
                <Radio className="mr-1 size-3 animate-pulse" />
                LIVE
              </Badge>
            )}
          </div>

          <h3 className="mt-4 font-semibold">{name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {subscribers}
            {' '}
            subscribers
          </p>

          <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
            {description}
          </p>

          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <span>
              {episodeCount}
              {' '}
              episodes
            </span>
          </div>

          <div className="mt-4 flex w-full gap-2">
            <Button
              variant={isSubscribed ? 'secondary' : 'default'}
              className="flex-1 gap-2"
              onClick={onSubscribe}
            >
              {isSubscribed
                ? (
                    <>
                      <Check className="size-4" />
                      Subscribed
                    </>
                  )
                : (
                    <>
                      Subscribe
                    </>
                  )}
            </Button>
            {isSubscribed && (
              <Button variant="outline" size="icon">
                <Bell className="size-4" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
