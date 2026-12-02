"use client"

import { useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  X,
  Music,
  Clock,
  TrendingUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { formatDuration, formatNumber } from "@/lib/utils"
import type { Track, User, Playlist } from "@/types"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"
import { getDemoAvatar, getDemoCoverArt } from "@/lib/demo-images"

const mockTracks: Track[] = Array.from({ length: 10 }, (_, i) => ({
  id: `${i + 1}`,
  title: `Search Result ${i + 1}`,
  description: `Description for track ${i + 1}`,
  artworkUrl: getDemoCoverArt(i),
  waveformUrl: "",
  streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  duration: 180 + i * 30,
  genre: "Electronic",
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

const mockUsers: User[] = Array.from({ length: 8 }, (_, i) => ({
  id: `u${i + 1}`,
  username: `user${i + 1}`,
  displayName: `User ${i + 1}`,
  avatarUrl: getDemoAvatar(i),
  headerUrl: "",
  bio: "Bio description for user",
  location: "City, Country",
  website: "",
  followersCount: Math.floor(Math.random() * 100000),
  followingsCount: Math.floor(Math.random() * 500),
  tracksCount: Math.floor(Math.random() * 50),
  isVerified: i < 2,
  isPro: true,
  createdAt: "2022-01-01T00:00:00Z",
  isFollowing: false,
}))

const mockPlaylists: Playlist[] = Array.from({ length: 6 }, (_, i) => ({
  id: `p${i + 1}`,
  title: `Playlist ${i + 1}`,
  description: `Description for playlist ${i + 1}`,
  artworkUrl: getDemoCoverArt(i),
  tracks: [],
  user: {
    id: `u${i + 1}`,
    username: `curator${i + 1}`,
    displayName: `Curator ${i + 1}`,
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
  isLiked: false,
  createdAt: "2024-01-15T10:00:00Z",
  updatedAt: "2024-01-15T10:00:00Z",
}))

const recentSearches = ["electronic music", "lofi beats", "ambient", "hip hop instrumentals", "chill vibes"]
const trendingSearches = ["summer hits 2024", "focus music", "workout playlist", "new releases", "underground electronic"]

export function SearchPage() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "")
  const [activeTab, setActiveTab] = useState<string>("tracks")
  const [hasSearched, setHasSearched] = useState(() => Boolean(searchParams.get("q")?.trim()))
  const [showSuggestions, setShowSuggestions] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      setHasSearched(true)
      setShowSuggestions(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Search</h1>
        <p className="text-muted-foreground mt-1">Find tracks, people, playlists, and more</p>
      </div>

      <form onSubmit={handleSearch} className="relative max-w-2xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setShowSuggestions(e.target.value.length > 0)
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          placeholder="Search for tracks, people, playlists..."
          className="w-full h-12 pl-12 pr-12 rounded-full bg-muted border-none focus:outline-none focus:ring-2 focus:ring-soundcloud-green text-base placeholder:text-muted-foreground"
          autoComplete="off"
          aria-label="Search"
        />
        {query && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </form>

      {showSuggestions && !hasSearched && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute z-10 w-full max-w-2xl mt-1 bg-card border border-border rounded-xl shadow-lg overflow-hidden"
        >
          <div className="p-3 border-b border-border">
            <p className="text-sm font-medium text-muted-foreground">Recent searches</p>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {recentSearches.map((search) => (
              <Button
                key={search}
                variant="ghost"
                className="w-full justify-start gap-3 px-3 py-2 hover:bg-accent"
                onClick={() => {
                  setQuery(search)
                  setHasSearched(true)
                  setShowSuggestions(false)
                }}
              >
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-left flex-1">{search}</span>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" aria-label="Remove">
                  <X className="h-3 w-3" />
                </Button>
              </Button>
            ))}
          </div>

          <div className="p-3 border-t border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">Trending searches</p>
            <div className="flex flex-wrap gap-2">
              {trendingSearches.map((search) => (
                <Button
                  key={search}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setQuery(search)
                    setHasSearched(true)
                    setShowSuggestions(false)
                  }}
                >
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {search}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {hasSearched && (
        <>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="tracks">Tracks</TabsTrigger>
              <TabsTrigger value="people">People</TabsTrigger>
              <TabsTrigger value="playlists">Playlists</TabsTrigger>
              <TabsTrigger value="albums">Albums</TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              {activeTab === "tracks" && (
                <TabsContent value="tracks">
                  <div className="space-y-3">
                    {mockTracks.map((track, index) => (
                      <motion.div
                        key={track.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <TrackListItem track={track} />
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              )}

              {activeTab === "people" && (
                <TabsContent value="people">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {mockUsers.map((user, index) => (
                      <motion.div
                        key={user.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <UserCard user={user} />
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              )}

              {activeTab === "playlists" && (
                <TabsContent value="playlists">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mockPlaylists.map((playlist, index) => (
                      <motion.div
                        key={playlist.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <PlaylistCard playlist={playlist} />
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              )}

              {activeTab === "albums" && (
                <TabsContent value="albums">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mockPlaylists.map((playlist, index) => (
                      <motion.div
                        key={playlist.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <PlaylistCard playlist={{ ...playlist, title: `${playlist.title} (Album)` }} />
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              )}
            </AnimatePresence>
          </Tabs>
        </>
      )}

      {!hasSearched && !showSuggestions && (
        <div className="text-center py-12">
          <Music className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
          <h2 className="text-xl font-medium mb-2">Start searching</h2>
          <p className="text-muted-foreground">Search for tracks, artists, playlists, and more</p>
        </div>
      )}
    </div>
  )
}

function TrackListItem({ track }: { track: Track }) {
  return (
    <div className="group flex items-center gap-4 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
      <Link to={`/track/${track.id}`} className="relative h-14 w-14 shrink-0 rounded-lg overflow-hidden">
        <ImageWithFallback src={track.artworkUrl} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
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
        <span className="hidden sm:block">{formatNumber(track.playbackCount)} plays</span>
        <span>{formatDuration(track.duration)}</span>
        <span className="hidden md:inline">{track.genre}</span>
      </div>
    </div>
  )
}

function UserCard({ user }: { user: User }) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <Link to={`@${user.username}`}>
            <Avatar className="h-12 w-12">
              <AvatarImage src={user.avatarUrl} alt={user.displayName} />
              <AvatarFallback>{user.displayName[0]}</AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex-1 min-w-0">
            <Link to={`@${user.username}`} className="font-medium truncate block hover:text-soundcloud-green transition-colors flex items-center gap-1">
              {user.displayName}
              {user.isVerified && <span className="text-soundcloud-green" aria-label="Verified">✓</span>}
            </Link>
            <p className="text-sm text-muted-foreground truncate">@{user.username}</p>
            <p className="text-xs text-muted-foreground">{formatNumber(user.followersCount)} followers</p>
          </div>
          <Button variant="outline" size="sm">Follow</Button>
        </div>
      </CardContent>
    </Card>
  )
}

function PlaylistCard({ playlist }: { playlist: Playlist }) {
  return (
    <Card className="overflow-hidden">
      <Link to={`/playlist/${playlist.id}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <ImageWithFallback src={playlist.artworkUrl} alt="" className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
        </div>
      </Link>
      <CardContent className="p-4">
        <Link to={`/playlist/${playlist.id}`} className="font-semibold truncate block hover:text-soundcloud-green transition-colors">
          {playlist.title}
        </Link>
        <Link to={`@${playlist.user.username}`} className="text-sm text-muted-foreground truncate block mt-1 hover:text-soundcloud-green transition-colors">
          By {playlist.user.displayName}
        </Link>
      </CardContent>
    </Card>
  )
}