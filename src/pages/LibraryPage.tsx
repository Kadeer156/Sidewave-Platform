"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Heart,
  ListMusic,
  Clock,
  Download,
  Plus,
  Play,
  MoreHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { TrackCard } from "@/components/track/TrackCard"
import { SectionHeader } from "@/components/layout/SectionHeader"
import { formatDuration } from "@/lib/utils"
import type { Track, Playlist } from "@/types"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"
import { getDemoAvatar, getDemoCoverArt } from "@/lib/demo-images"

const mockLikedTracks: Track[] = Array.from({ length: 6 }, (_, i) => ({
  id: `liked-${i + 1}`,
  title: `Liked Track ${i + 1}`,
  description: `A track you liked`,
  artworkUrl: getDemoCoverArt(i),
  waveformUrl: "",
  streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  duration: 180 + i * 30,
  genre: "Electronic",
  tags: [],
  playbackCount: Math.floor(Math.random() * 100000),
  likesCount: Math.floor(Math.random() * 5000),
  repostsCount: Math.floor(Math.random() * 1000),
  commentsCount: Math.floor(Math.random() * 100),
  downloadCount: Math.floor(Math.random() * 50),
  isLiked: true,
  isReposted: false,
  isDownloadable: true,
  createdAt: "2024-01-15T10:00:00Z",
  user: {
    id: `u${i + 1}`,
    username: `artist${i + 1}`,
    displayName: `Artist ${i + 1}`,
    avatarUrl: getDemoAvatar(i),
    headerUrl: "",
    bio: "",
    location: "",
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

const mockPlaylists: Playlist[] = Array.from({ length: 4 }, (_, i) => ({
  id: `playlist-${i + 1}`,
  title: `My Playlist ${i + 1}`,
  description: `A curated playlist`,
  artworkUrl: getDemoCoverArt(i),
  tracks: [],
  user: {
    id: "current-user",
    username: "currentuser",
    displayName: "Current User",
    avatarUrl: "",
    headerUrl: "",
    bio: "",
    location: "",
    website: "",
    followersCount: 0,
    followingsCount: 0,
    tracksCount: 0,
    isVerified: false,
    isPro: true,
    createdAt: "2022-01-01T00:00:00Z",
    isFollowing: false,
  },
  isLiked: false,
  createdAt: "2024-01-15T10:00:00Z",
  updatedAt: "2024-01-15T10:00:00Z",
}))

const mockHistory: Track[] = Array.from({ length: 10 }, (_, i) => ({
  id: `history-${i + 1}`,
  title: `History Track ${i + 1}`,
  description: `Recently played`,
  artworkUrl: getDemoCoverArt(i),
  waveformUrl: "",
  streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  duration: 180 + i * 30,
  genre: "Electronic",
  tags: [],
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
    username: `artist${i + 1}`,
    displayName: `Artist ${i + 1}`,
    avatarUrl: getDemoAvatar(i),
    headerUrl: "",
    bio: "",
    location: "",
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

export function LibraryPage() {
  const [activeTab, setActiveTab] = useState<string>("likes")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Library</h1>
          <p className="text-muted-foreground mt-1">Your saved music and playlists</p>
        </div>
        <Button variant="soundcloud" asChild>
          <Link to="/upload">
            <Plus className="h-4 w-4 mr-2" />
            Upload
          </Link>
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="likes">
            <Heart className="h-4 w-4 mr-2" />
            Likes
          </TabsTrigger>
          <TabsTrigger value="playlists">
            <ListMusic className="h-4 w-4 mr-2" />
            Playlists
          </TabsTrigger>
          <TabsTrigger value="history">
            <Clock className="h-4 w-4 mr-2" />
            History
          </TabsTrigger>
          <TabsTrigger value="downloads">
            <Download className="h-4 w-4 mr-2" />
            Downloads
          </TabsTrigger>
        </TabsList>

        <TabsContent value="likes">
          {mockLikedTracks.length === 0 ? (
            <EmptyState
              icon={Heart}
              title="No liked tracks yet"
              description="Start liking tracks to build your collection"
              action={<Button variant="soundcloud" asChild><Link to="/discover">Discover music</Link></Button>}
            />
          ) : (
            <SectionHeader title="Liked tracks" action={{ label: "View all", href: "/library/likes" }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {mockLikedTracks.map((track, index) => (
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
          )}
        </TabsContent>

        <TabsContent value="playlists">
          {mockPlaylists.length === 0 ? (
            <EmptyState
              icon={ListMusic}
              title="No playlists yet"
              description="Create your first playlist to organize your favorite tracks"
              action={<Button variant="soundcloud">Create playlist</Button>}
            />
          ) : (
            <SectionHeader title="Your playlists" action={{ label: "Create new", href: "/playlist/new" }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockPlaylists.map((playlist, index) => (
                  <motion.div
                    key={playlist.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <PlaylistCard playlist={playlist} />
                  </motion.div>
                ))}
                <Card className="border-dashed border-2 border-border hover:border-soundcloud-green/50 transition-colors">
                  <CardContent className="flex flex-col items-center justify-center h-48 text-center p-6">
                    <Plus className="h-12 w-12 text-muted-foreground mb-3" />
                    <h3 className="font-semibold mb-1">Create playlist</h3>
                    <p className="text-sm text-muted-foreground mb-4">Start a new playlist</p>
                    <Button variant="outline" asChild>
                      <Link to="/playlist/new">Create</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </SectionHeader>
          )}
        </TabsContent>

        <TabsContent value="history">
          {mockHistory.length === 0 ? (
            <EmptyState
              icon={Clock}
              title="No listening history"
              description="Your recently played tracks will appear here"
            />
          ) : (
            <SectionHeader title="Recently played">
              <div className="space-y-2">
                {mockHistory.map((track, index) => (
                  <motion.div
                    key={track.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <HistoryTrackItem track={track} />
                  </motion.div>
                ))}
              </div>
            </SectionHeader>
          )}
        </TabsContent>

        <TabsContent value="downloads">
          <EmptyState
            icon={Download}
            title="No downloads yet"
            description="Download tracks for offline listening with SoundCloud Go+"
            action={<Button variant="outline">Learn more about Go+</Button>}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function EmptyState({ icon: Icon, title, description, action }: { icon: React.ComponentType<{ className?: string }>; title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="text-center py-16">
      <Icon className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
      <h2 className="text-xl font-medium mb-2">{title}</h2>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto">{description}</p>
      {action}
    </div>
  )
}

function PlaylistCard({ playlist }: { playlist: Playlist }) {
  return (
    <Card className="overflow-hidden group">
      <Link to={`/playlist/${playlist.id}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <ImageWithFallback src={playlist.artworkUrl} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Play className="h-12 w-12 text-white" />
          </div>
        </div>
      </Link>
      <CardContent className="p-4">
        <Link to={`/playlist/${playlist.id}`} className="font-semibold truncate block hover:text-soundcloud-green transition-colors">
          {playlist.title}
        </Link>
        <p className="text-sm text-muted-foreground truncate block mt-1">{playlist.description}</p>
        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
          <span>{playlist.tracks.length || 0} tracks</span>
          <span>•</span>
          <span>Updated {new Date(playlist.updatedAt).toLocaleDateString()}</span>
        </div>
      </CardContent>
    </Card>
  )
}

function HistoryTrackItem({ track }: { track: Track }) {
  return (
    <div className="group flex items-center gap-4 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
      <Link to={`/track/${track.id}`} className="relative h-14 w-14 shrink-0 rounded-lg overflow-hidden">
        <ImageWithFallback src={track.artworkUrl} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Play className="h-6 w-6 text-white" />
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
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span>{formatDuration(track.duration)}</span>
        <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}