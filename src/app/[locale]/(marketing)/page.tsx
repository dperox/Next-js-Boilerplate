'use client';

import type { Episode } from '@/components/podcasts/EpisodeList';
import type { VideoCardProps } from '@/components/podcasts/VideoCard';
import { ChevronRight } from 'lucide-react';
import * as React from 'react';
import { CategoriesRow } from '@/components/podcasts/CategoryPill';
import { ChannelCard } from '@/components/podcasts/ChannelCard';
import { EpisodeList } from '@/components/podcasts/EpisodeList';
import { FeaturedPodcast } from '@/components/podcasts/FeaturedPodcast';
import { Header } from '@/components/podcasts/Header';
import { PodcastPlayer } from '@/components/podcasts/PodcastPlayer';
import { Sidebar } from '@/components/podcasts/Sidebar';
import { VideoCard } from '@/components/podcasts/VideoCard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/libs/utils';

// Sample data
const categories = [
  'All',
  'Technology',
  'Business',
  'Entertainment',
  'Education',
  'Science',
  'Health',
  'Comedy',
  'News',
  'Sports',
  'Music',
  'True Crime',
];

const trendingVideos: VideoCardProps[] = [
  {
    id: '1',
    title: 'The Future of AI: How Machine Learning is Transforming Everything',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format',
    duration: '45:32',
    views: '1.2M',
    date: '2 days ago',
    channel: {
      name: 'Tech Insights',
      avatar: 'https://i.pravatar.cc/150?u=tech1',
      verified: true,
    },
    category: 'Technology',
  },
  {
    id: '2',
    title: 'Building a Million Dollar Business from Scratch - Success Stories',
    thumbnail: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&auto=format',
    duration: '1:02:15',
    views: '850K',
    date: '1 week ago',
    channel: {
      name: 'Business Mastery',
      avatar: 'https://i.pravatar.cc/150?u=biz',
      verified: true,
    },
    category: 'Business',
  },
  {
    id: '3',
    title: 'Deep Dive into Quantum Computing - A Beginner\'s Guide',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format',
    duration: '38:45',
    views: '620K',
    date: '3 days ago',
    channel: {
      name: 'Science Simplified',
      avatar: 'https://i.pravatar.cc/150?u=sci',
      verified: true,
    },
    category: 'Science',
  },
  {
    id: '4',
    title: 'Mental Health Matters: Strategies for a Balanced Life',
    thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format',
    duration: '52:20',
    views: '1.5M',
    date: '5 days ago',
    channel: {
      name: 'Wellness Daily',
      avatar: 'https://i.pravatar.cc/150?u=health',
      verified: false,
    },
    category: 'Health',
  },
  {
    id: '5',
    title: 'The Art of Storytelling: How to Captivate Your Audience',
    thumbnail: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&auto=format',
    duration: '28:15',
    views: '430K',
    date: '1 day ago',
    channel: {
      name: 'Creative Academy',
      avatar: 'https://i.pravatar.cc/150?u=creative',
      verified: true,
    },
    category: 'Education',
    isLive: true,
  },
  {
    id: '6',
    title: 'Stand-Up Comedy Special: Late Night Laughs',
    thumbnail: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800&auto=format',
    duration: '1:15:00',
    views: '2.1M',
    date: '2 weeks ago',
    channel: {
      name: 'Comedy Central',
      avatar: 'https://i.pravatar.cc/150?u=comedy',
      verified: true,
    },
    category: 'Comedy',
    progress: 45,
  },
];

const recentEpisodes: Episode[] = [
  {
    id: 'ep1',
    title: 'How I Built This: The Spotify Story',
    description: 'Daniel Ek shares the journey of building the world\'s largest music streaming platform from a small Swedish startup.',
    thumbnail: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&auto=format',
    duration: '58:32',
    date: 'Today',
    episodeNumber: 127,
    isNew: true,
  },
  {
    id: 'ep2',
    title: 'The Psychology of Peak Performance',
    description: 'Dr. Sarah Chen discusses the mental frameworks used by top athletes and executives to achieve extraordinary results.',
    thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format',
    duration: '42:15',
    date: 'Yesterday',
    episodeNumber: 126,
    isNew: true,
  },
  {
    id: 'ep3',
    title: 'Cryptocurrency 2024: What You Need to Know',
    description: 'A comprehensive overview of the current state of crypto markets, emerging trends, and what experts predict for the future.',
    thumbnail: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400&auto=format',
    duration: '1:05:48',
    date: '2 days ago',
    episodeNumber: 125,
  },
  {
    id: 'ep4',
    title: 'The Science of Sleep: Optimizing Your Rest',
    description: 'Neuroscientist Dr. Matthew Walker explains why sleep is the most important factor in cognitive performance and longevity.',
    thumbnail: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&auto=format',
    duration: '49:20',
    date: '3 days ago',
    episodeNumber: 124,
  },
];

const channels = [
  {
    id: 'ch1',
    name: 'Tech Insights',
    avatar: 'https://i.pravatar.cc/150?u=tech1',
    subscribers: '2.4M',
    description: 'Your daily dose of technology news, reviews, and deep dives.',
    episodeCount: 384,
    isLive: true,
  },
  {
    id: 'ch2',
    name: 'Business Mastery',
    avatar: 'https://i.pravatar.cc/150?u=biz',
    subscribers: '1.8M',
    description: 'Learn from successful entrepreneurs and business leaders.',
    episodeCount: 256,
    isSubscribed: true,
  },
  {
    id: 'ch3',
    name: 'Science Simplified',
    avatar: 'https://i.pravatar.cc/150?u=sci',
    subscribers: '3.1M',
    description: 'Making complex scientific concepts accessible to everyone.',
    episodeCount: 412,
  },
  {
    id: 'ch4',
    name: 'Wellness Daily',
    avatar: 'https://i.pravatar.cc/150?u=health',
    subscribers: '950K',
    description: 'Health, fitness, and mindfulness for a better life.',
    episodeCount: 189,
    isSubscribed: true,
  },
];

// Pre-computed progress values for continue watching
const continueWatchingProgress = [25, 65, 40, 80];

export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [volume, setVolume] = React.useState(75);
  const [isMuted, setIsMuted] = React.useState(false);

  const currentEpisode = {
    title: 'The Future of AI: How Machine Learning is Transforming Everything',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format',
    channel: {
      name: 'Tech Insights',
      avatar: 'https://i.pravatar.cc/150?u=tech1',
    },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <main className={cn('pb-24 transition-all lg:ml-64')}>
        <div className="mx-auto max-w-screen-2xl px-4 py-6">
          {/* Categories */}
          <div className="mb-6">
            <CategoriesRow
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          {/* Featured Podcast */}
          <FeaturedPodcast
            title="The Future of Work: Remote, Hybrid, or Office?"
            description="Join us for an in-depth discussion with industry leaders about how the workplace is evolving, the challenges companies face, and what employees want from their work environment in 2024 and beyond."
            thumbnail="https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=1200&auto=format"
            duration="1:12:45"
            views="3.2M"
            category="Business"
            channel={{
              name: 'Future Forward',
              avatar: 'https://i.pravatar.cc/150?u=future',
              subscribers: '5.6M',
            }}
            isNew
            onPlay={() => setIsPlaying(true)}
          />

          {/* Tabs Section */}
          <Tabs defaultValue="trending" className="mt-10">
            <TabsList className="mb-6 h-auto gap-2 bg-transparent p-0">
              <TabsTrigger
                value="trending"
                className="rounded-lg border border-transparent bg-muted px-4 py-2 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                🔥 Trending
              </TabsTrigger>
              <TabsTrigger
                value="recent"
                className="rounded-lg border border-transparent bg-muted px-4 py-2 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                🕐 Recent Episodes
              </TabsTrigger>
              <TabsTrigger
                value="channels"
                className="rounded-lg border border-transparent bg-muted px-4 py-2 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                📺 Popular Channels
              </TabsTrigger>
            </TabsList>

            {/* Trending Videos */}
            <TabsContent value="trending" className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {trendingVideos.map(video => (
                  <VideoCard
                    key={video.id}
                    {...video}
                    onClick={() => setIsPlaying(true)}
                  />
                ))}
              </div>
              <div className="mt-8 text-center">
                <Button variant="outline" className="gap-2">
                  Load More
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </TabsContent>

            {/* Recent Episodes */}
            <TabsContent value="recent" className="mt-0">
              <div className="rounded-xl border bg-card p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold">Recent Episodes</h2>
                  <Button variant="ghost" className="gap-1 text-primary">
                    View All
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
                <EpisodeList
                  episodes={recentEpisodes}
                  onPlay={() => setIsPlaying(true)}
                />
              </div>
            </TabsContent>

            {/* Popular Channels */}
            <TabsContent value="channels" className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {channels.map(channel => (
                  <ChannelCard
                    key={channel.id}
                    {...channel}
                  />
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Continue Watching Section */}
          <section className="mt-12">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Continue Watching</h2>
              <Button variant="ghost" className="gap-1 text-primary">
                See All
                <ChevronRight className="size-4" />
              </Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {trendingVideos.slice(0, 4).map((video, index) => (
                <VideoCard
                  key={video.id}
                  {...video}
                  progress={continueWatchingProgress[index]}
                  onClick={() => setIsPlaying(true)}
                />
              ))}
            </div>
          </section>

          {/* Recommended Section */}
          <section className="mt-12">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Recommended For You</h2>
              <Button variant="ghost" className="gap-1 text-primary">
                See All
                <ChevronRight className="size-4" />
              </Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[...trendingVideos].reverse().slice(0, 4).map(video => (
                <VideoCard
                  key={`rec-${video.id}`}
                  {...video}
                  onClick={() => setIsPlaying(true)}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Player */}
      <PodcastPlayer
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={2732}
        volume={volume}
        isMuted={isMuted}
        currentEpisode={currentEpisode}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onSeek={time => setCurrentTime(time)}
        onVolumeChange={vol => setVolume(vol)}
        onMuteToggle={() => setIsMuted(!isMuted)}
        onNext={() => {}}
        onPrevious={() => {}}
      />
    </div>
  );
}
