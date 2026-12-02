"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Music,
  TrendingUp,
  Clock,
  Heart,
  Globe,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { TrackCard } from "@/components/track/TrackCard"
import { SectionHeader } from "@/components/layout/SectionHeader"
import { formatNumber } from "@/lib/utils"
import type { Track } from "@/types"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"
import { getDemoAvatar, getDemoCoverArt } from "@/lib/demo-images"

const mockTracks: Track[] = Array.from({ length: 12 }, (_, i) => ({
  id: `${i + 1}`,
  title: `Track ${i + 1}`,
  description: `Description for track ${i + 1}`,
  artworkUrl: getDemoCoverArt(i),
  waveformUrl: "",
  streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  duration: 180 + i * 30,
  genre: ["Electronic", "Hip Hop", "Rock", "Pop", "Ambient"][i % 5],
  tags: ["tag1", "tag2"],
  playbackCount: Math.floor(Math.random() * 100000),
  likesCount: Math.floor(Math.random() * 5000),
  repostsCount: Math.floor(Math.random() * 1000),
  commentsCount: Math.floor(Math.random() * 100),
  downloadCount: Math.floor(Math.random() * 50),
  isLiked: false,
  isReposted: false,
  isDownloadable: true,
  createdAt: "2024-01-15T10:00:00Z",
  user: {
    id: `u${i + 1}`,
    username: `user${i + 1}`,
    displayName: `User ${i + 1}`,
    avatarUrl: getDemoAvatar(i),
    headerUrl: "",
    bio: "Bio",
    location: "Location",
    website: "",
    followersCount: 1000,
    followingsCount: 100,
    tracksCount: 10,
    isVerified: false,
    isPro: true,
    createdAt: "2022-01-01T00:00:00Z",
    isFollowing: false,
  },
  license: "all-rights-reserved",
  bpm: 120,
  key: "Am",
}))

const categories = [
  { name: "All", icon: Globe, count: "200M+" },
  { name: "Trending", icon: TrendingUp, count: "50M+" },
  { name: "New & Hot", icon: Clock, count: "10M+" },
  { name: "Top Charts", icon: Heart, count: "5M+" },
]

const genres = [
  { name: "Electronic", color: "from-purple-600 to-pink-600", trackCount: 2500000 },
  { name: "Hip Hop", color: "from-orange-600 to-red-600", trackCount: 1800000 },
  { name: "Rock", color: "from-gray-700 to-gray-900", trackCount: 1200000 },
  { name: "Pop", color: "from-pink-500 to-rose-500", trackCount: 2100000 },
  { name: "Ambient", color: "from-blue-600 to-cyan-600", trackCount: 450000 },
  { name: "Jazz", color: "from-amber-600 to-yellow-600", trackCount: 380000 },
  { name: "Classical", color: "from-indigo-600 to-purple-600", trackCount: 320000 },
  { name: "Country", color: "from-yellow-600 to-orange-600", trackCount: 290000 },
]

export function DiscoverPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Discover</h1>
        <p className="text-muted-foreground mt-1">Find new music, podcasts, and creators</p>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist">
        {categories.map((cat) => (
          <Button
            key={cat.name}
            variant={activeCategory === cat.name ? "soundcloud" : "outline"}
            size="sm"
            role="tab"
            aria-selected={activeCategory === cat.name}
            onClick={() => setActiveCategory(cat.name)}
            className="gap-1"
          >
            <cat.icon className="h-4 w-4" />
            {cat.name}
            <span className="text-xs opacity-70">{cat.count}</span>
          </Button>
        ))}
      </div>

      <SectionHeader title="Popular genres">
        <ScrollArea className="h-48" type="always">
          <div className="flex gap-4 pb-4">
            {genres.map((genre, index) => (
              <motion.div
                key={genre.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                style={{ minWidth: 180 }}
              >
                <GenreCard genre={genre} />
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </SectionHeader>

      <SectionHeader title="Trending tracks" action={{ label: "View all", href: "/discover/trending" }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {mockTracks.slice(0, 8).map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <TrackCard track={track} />
            </motion.div>
          ))}
        </div>
      </SectionHeader>

      <SectionHeader title="Top creators" action={{ label: "View all", href: "/discover/creators" }}>
        <ScrollArea className="h-64" type="always">
          <div className="flex gap-4 pb-4">
            {creators.map((creator, index) => (
              <motion.div
                key={creator.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                style={{ minWidth: 200 }}
              >
                <CreatorCard creator={creator} />
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </SectionHeader>

      <SectionHeader title="Recommended playlists" action={{ label: "View all", href: "/discover/playlists" }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {playlists.map((playlist, index) => (
            <motion.div
              key={playlist.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <PlaylistCard playlist={playlist} />
            </motion.div>
          ))}
        </div>
      </SectionHeader>
    </div>
  )
}

function GenreCard({ genre }: { genre: { name: string; color: string; trackCount: number } }) {
  return (
    <Link to={`/genre/${genre.name.toLowerCase()}`} className="group relative h-40 w-[180px] shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 p-4 flex flex-col justify-between">
      <Music className="h-10 w-10 text-white/80 group-hover:text-white transition-colors" />
      <div>
        <h3 className="text-lg font-bold text-white group-hover:underline">{genre.name}</h3>
        <p className="text-xs text-white/60">{formatNumber(genre.trackCount)} tracks</p>
      </div>
    </Link>
  )
}

const creators = Array.from({ length: 10 }, (_, i) => ({
  id: `c${i + 1}`,
  username: `creator${i + 1}`,
  displayName: `Creator ${i + 1}`,
  avatarUrl: getDemoAvatar(i),
  followersCount: Math.floor(Math.random() * 100000),
  tracksCount: Math.floor(Math.random() * 50),
  isVerified: i < 3,
}))

function CreatorCard({ creator }: { creator: typeof creators[0] }) {
  return (
    <div className="flex flex-col items-center text-center">
      <Link to={`@${creator.username}`} className="relative">
        <Avatar className="h-20 w-20">
          <AvatarImage src={creator.avatarUrl} alt={creator.displayName} />
          <AvatarFallback>{creator.displayName[0]}</AvatarFallback>
        </Avatar>
        {creator.isVerified && (
          <span className="absolute bottom-1 right-1 bg-soundcloud-green text-white text-xs rounded-full px-1.5" aria-label="Verified">✓</span>
        )}
      </Link>
      <Link to={`@${creator.username}`} className="mt-3 font-medium truncate w-full hover:text-soundcloud-green transition-colors">
        {creator.displayName}
      </Link>
      <p className="text-sm text-muted-foreground">{formatNumber(creator.followersCount)} followers</p>
      <p className="text-xs text-muted-foreground">{creator.tracksCount} tracks</p>
    </div>
  )
}

const playlists = Array.from({ length: 4 }, (_, i) => ({
  id: `p${i + 1}`,
  title: `Playlist ${i + 1}`,
  description: `Description for playlist ${i + 1}`,
  artworkUrl: getDemoCoverArt(i),
  trackCount: Math.floor(Math.random() * 50) + 10,
  duration: Math.floor(Math.random() * 10000),
  user: {
    displayName: `Curator ${i + 1}`,
    username: `curator${i + 1}`,
    avatarUrl: getDemoAvatar(i),
  },
}))

function PlaylistCard({ playlist }: { playlist: typeof playlists[0] }) {
  return (
    <Card className="overflow-hidden">
      <Link to={`/playlist/${playlist.id}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <ImageWithFallback src={playlist.artworkUrl} alt="" className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
        </div>
      </Link>
      <CardContent className="p-4">
        <Link to={`/playlist/${playlist.id}`} className="font-semibold truncate block hover:text-soundcloud-green transition-colors">
          {playlist.title}
        </Link>
        <Link to={`@${playlist.user.username}`} className="text-sm text-muted-foreground truncate block mt-1 hover:text-soundcloud-green transition-colors">
          By {playlist.user.displayName}
        </Link>
        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
          <span>{playlist.trackCount} tracks</span>
          <span>•</span>
          <span>{Math.floor(playlist.duration / 60)} min</span>
        </div>
      </CardContent>
    </Card>
  )
}