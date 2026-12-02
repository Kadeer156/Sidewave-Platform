"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Play,
  MoreHorizontal,
  Music,
  Globe,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { TrackCard } from "@/components/track/TrackCard"
import { SectionHeader } from "@/components/layout/SectionHeader"
import { formatDuration, formatNumber } from "@/lib/utils"
import { usePlayerStore } from "@/store/player"
import type { Track } from "@/types"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"

const mockTracks: Track[] = [
  {
    id: "1",
    title: "Midnight Dreams",
    description: "A chill electronic track perfect for late night coding sessions",
    artworkUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
    waveformUrl: "",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: 245,
    genre: "Electronic",
    tags: ["chill", "electronic", "ambient"],
    playbackCount: 125000,
    likesCount: 3420,
    repostsCount: 567,
    commentsCount: 89,
    downloadCount: 123,
    isLiked: false,
    isReposted: false,
    isDownloadable: true,
    createdAt: "2024-01-15T10:00:00Z",
    user: {
      id: "u1",
      username: "midnightproducer",
      displayName: "Midnight Producer",
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      headerUrl: "",
      bio: "Electronic music producer from Berlin",
      location: "Berlin, Germany",
      website: "",
      followersCount: 12500,
      followingsCount: 340,
      tracksCount: 45,
      isVerified: true,
      isPro: true,
      createdAt: "2022-01-01T00:00:00Z",
      isFollowing: false,
    },
    license: "all-rights-reserved",
    bpm: 120,
    key: "Am",
  },
  {
    id: "2",
    title: "Summer Vibes",
    description: "Feel good summer track with tropical house influences",
    artworkUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384ebf?w=400&h=400&fit=crop",
    waveformUrl: "",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: 198,
    genre: "Tropical House",
    tags: ["summer", "tropical", "house", "upbeat"],
    playbackCount: 89000,
    likesCount: 2100,
    repostsCount: 340,
    commentsCount: 56,
    downloadCount: 89,
    isLiked: true,
    isReposted: false,
    isDownloadable: true,
    createdAt: "2024-01-20T14:30:00Z",
    user: {
      id: "u2",
      username: "tropicalbeats",
      displayName: "Tropical Beats",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      headerUrl: "",
      bio: "Tropical house producer",
      location: "Miami, USA",
      website: "",
      followersCount: 8900,
      followingsCount: 210,
      tracksCount: 32,
      isVerified: false,
      isPro: true,
      createdAt: "2022-03-15T00:00:00Z",
      isFollowing: true,
    },
    license: "cc-by",
    bpm: 115,
    key: "F#m",
  },
  {
    id: "3",
    title: "Lo-Fi Study Beats",
    description: "Relaxing lo-fi hip hop beats for studying and focus",
    artworkUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop",
    waveformUrl: "",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: 312,
    genre: "Lo-Fi",
    tags: ["lofi", "study", "chill", "hiphop"],
    playbackCount: 256000,
    likesCount: 8900,
    repostsCount: 1200,
    commentsCount: 234,
    downloadCount: 456,
    isLiked: false,
    isReposted: true,
    isDownloadable: true,
    createdAt: "2024-01-10T09:00:00Z",
    user: {
      id: "u3",
      username: "lofistudio",
      displayName: "Lofi Studio",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      headerUrl: "",
      bio: "Lo-fi beats for studying and relaxing",
      location: "Tokyo, Japan",
      website: "",
      followersCount: 45000,
      followingsCount: 120,
      tracksCount: 78,
      isVerified: true,
      isPro: true,
      createdAt: "2021-06-01T00:00:00Z",
      isFollowing: false,
    },
    license: "all-rights-reserved",
    bpm: 85,
    key: "Cm",
  },
  {
    id: "4",
    title: "Deep Focus",
    description: "Ambient electronic music for deep work and meditation",
    artworkUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
    waveformUrl: "",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: 420,
    genre: "Ambient",
    tags: ["ambient", "focus", "meditation", "electronic"],
    playbackCount: 67000,
    likesCount: 1890,
    repostsCount: 234,
    commentsCount: 45,
    downloadCount: 67,
    isLiked: false,
    isReposted: false,
    isDownloadable: false,
    createdAt: "2024-01-25T16:00:00Z",
    user: {
      id: "u4",
      username: "ambientjourneys",
      displayName: "Ambient Journeys",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      headerUrl: "",
      bio: "Creating soundscapes for the mind",
      location: "Reykjavik, Iceland",
      website: "",
      followersCount: 5600,
      followingsCount: 89,
      tracksCount: 23,
      isVerified: false,
      isPro: false,
      createdAt: "2023-02-01T00:00:00Z",
      isFollowing: false,
    },
    license: "all-rights-reserved",
    bpm: null,
    key: null,
  },
]

export function HomePage() {
  const [streamTracks] = useState(mockTracks)
  const [recommendedTracks] = useState(mockTracks.slice(0, 3))
  const [popularTracks] = useState(mockTracks.slice(1))

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-950 px-6 py-8 text-white shadow-xl sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-12 -top-24 -z-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200">Your daily soundtrack</p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Find your next favorite sound.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">Pick up where you left off, explore fresh releases, and make room for something unexpected.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="soundcloud" asChild>
                <Link to="/discover"><Play className="mr-2 h-4 w-4 fill-current" />Explore music</Link>
              </Button>
              <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white" asChild>
                <Link to="/upload">Upload a track</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <SectionHeader title="Your Stream" action={{ label: "View all", href: "/stream" }}>
        <ScrollArea className="h-80" type="always">
          <div className="flex gap-4 pb-4">
            {streamTracks.map((track, index) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="w-[min(78vw,280px)] shrink-0"
              >
                <TrackCard track={track} variant="stream" />
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </SectionHeader>

      <SectionHeader title="Recommended for you" action={{ label: "View all", href: "/discover" }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {recommendedTracks.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <TrackCard track={track} variant="default" />
            </motion.div>
          ))}
        </div>
      </SectionHeader>

      <SectionHeader title="Trending now" action={{ label: "View all", href: "/discover/trending" }}>
        <div className="space-y-3">
          {popularTracks.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <TrackListItem track={track} rank={index + 1} />
            </motion.div>
          ))}
        </div>
      </SectionHeader>

      <SectionHeader title="Popular genres" action={{ label: "Explore all", href: "/genres" }}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {genres.map((genre, index) => (
            <motion.div
              key={genre.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <GenreCard genre={genre} />
            </motion.div>
          ))}
        </div>
      </SectionHeader>
    </div>
  )
}

function TrackListItem({ track, rank }: { track: Track; rank: number }) {
  const { setQueue } = usePlayerStore()

  return (
    <div className="group flex items-center gap-4 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer"
      onClick={() => setQueue([track], 0)}
    >
      <span className="text-lg font-bold text-muted-foreground w-8 text-right">
        {rank}
      </span>
      <Link to={`/track/${track.id}`} className="relative h-12 w-12 shrink-0 rounded-lg overflow-hidden">
        <ImageWithFallback src={track.artworkUrl} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Play className="h-8 w-8 text-white" />
        </div>
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/track/${track.id}`} className="font-medium truncate block hover:text-soundcloud-green transition-colors group-hover:underline">
          {track.title}
        </Link>
        <Link to={`@${track.user.username}`} className="text-sm text-muted-foreground truncate block hover:text-soundcloud-green transition-colors">
          {track.user.displayName}
        </Link>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="hidden sm:block">{formatNumber(track.playbackCount)} plays</span>
        <span>{formatDuration(track.duration)}</span>
      </div>
      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    </div>
  )
}

function GenreCard({ genre }: { genre: { name: string; icon: React.ComponentType<{ className?: string }>; color: string; trackCount: number } }) {
  return (
    <Link to={`/genre/${genre.name.toLowerCase()}`} className="group relative h-40 rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <genre.icon className="h-8 w-8 text-white/80 group-hover:text-white transition-colors" />
        <span className="text-xs text-white/60">{formatNumber(genre.trackCount)} tracks</span>
      </div>
      <div>
        <h3 className="text-lg font-bold text-white group-hover:underline">{genre.name}</h3>
        <p className="text-xs text-white/60">Explore {genre.name.toLowerCase()}</p>
      </div>
    </Link>
  )
}

const genres = [
  { name: "Electronic", icon: Music, color: "from-purple-600 to-pink-600", trackCount: 2500000 },
  { name: "Hip Hop", icon: Music, color: "from-orange-600 to-red-600", trackCount: 1800000 },
  { name: "Rock", icon: Music, color: "from-gray-700 to-gray-900", trackCount: 1200000 },
  { name: "Pop", icon: Globe, color: "from-pink-500 to-rose-500", trackCount: 2100000 },
  { name: "Ambient", icon: Globe, color: "from-blue-600 to-cyan-600", trackCount: 450000 },
]
