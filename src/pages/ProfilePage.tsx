"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Music,
  Heart,
  ListMusic,
  User,
  Users,
  MoreHorizontal,
  Share2,
  MapPin,
  Globe,
  Play,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { TrackCard } from "@/components/track/TrackCard"
import { formatNumber } from "@/lib/utils"
import type { Track, User as ProfileUser } from "@/types"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"
import { getDemoCoverArt } from "@/lib/demo-images"

const mockUser: ProfileUser = {
  id: "u1",
  username: "soundclouduser",
  displayName: "SoundCloud User",
  avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  headerUrl: "https://images.unsplash.com/photo-1470225620780?w=1200&h=400&fit=crop",
  bio: "Music producer and DJ from Berlin. Creating electronic soundscapes since 2015. 🎵\n\nFor bookings: booking@example.com",
  location: "Berlin, Germany",
  website: "https://example.com",
  followersCount: 12500,
  followingsCount: 340,
  tracksCount: 45,
  isVerified: true,
  isPro: true,
  createdAt: "2022-01-01T00:00:00Z",
  isFollowing: false,
}

const mockTracks: Track[] = Array.from({ length: 8 }, (_, i) => ({
  id: `track-${i + 1}`,
  title: `Track ${i + 1}`,
  description: `Description for track ${i + 1}`,
  artworkUrl: getDemoCoverArt(i),
  waveformUrl: "",
  streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  duration: 180 + i * 30,
  genre: "Electronic",
  tags: ["electronic", "ambient"],
  playbackCount: Math.floor(Math.random() * 100000),
  likesCount: Math.floor(Math.random() * 5000),
  repostsCount: Math.floor(Math.random() * 1000),
  commentsCount: Math.floor(Math.random() * 100),
  downloadCount: Math.floor(Math.random() * 50),
  isLiked: false,
  isReposted: false,
  isDownloadable: true,
  createdAt: "2024-01-15T10:00:00Z",
  user: mockUser,
  license: "all-rights-reserved",
  bpm: 120,
  key: "Am",
}))

const mockPlaylists = Array.from({ length: 4 }, (_, i) => ({
  id: `playlist-${i + 1}`,
  title: `Playlist ${i + 1}`,
  description: `A curated playlist`,
  artworkUrl: getDemoCoverArt(i),
  trackCount: Math.floor(Math.random() * 30) + 10,
  duration: Math.floor(Math.random() * 5000),
  isLiked: false,
  user: mockUser,
  createdAt: "2024-01-15T10:00:00Z",
  updatedAt: "2024-01-15T10:00:00Z",
}))

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState<string>("tracks")
  const [isFollowing, setIsFollowing] = useState(mockUser.isFollowing)

  const handleFollow = () => {
    setIsFollowing(!isFollowing)
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <div className="aspect-[4/1] w-full overflow-hidden">
          {mockUser.headerUrl && (
            <ImageWithFallback
              src={mockUser.headerUrl}
              alt=""
              className="h-full w-full object-cover"
            />
          )}
          {!mockUser.headerUrl && (
            <div className="h-full w-full bg-gradient-to-r from-soundcloud-green/20 to-soundcloud-green/5" />
          )}
        </div>

        <div className="relative -mt-16 px-4 pb-6">
          <div className="mx-auto max-w-screen-2xl flex flex-col lg:flex-row lg:items-end gap-4">
            <div className="relative z-10">
              <Avatar className="h-28 w-28 border-4 border-background">
                <AvatarImage src={mockUser.avatarUrl} alt={mockUser.displayName} />
                <AvatarFallback className="text-3xl font-bold">{mockUser.displayName[0]}</AvatarFallback>
              </Avatar>
              {mockUser.isVerified && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="absolute -bottom-1 -right-1 bg-soundcloud-green text-white text-xs rounded-full px-1.5 flex items-center justify-center" aria-label="Verified">
                      <Check className="h-3 w-3" />
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>Verified</TooltipContent>
                </Tooltip>
              )}
            </div>

            <div className="flex-1 lg:w-auto">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-bold">{mockUser.displayName}</h1>
                    {mockUser.isVerified && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Badge variant="soundcloud" className="gap-1">
                            <Check className="h-3 w-3" />
                            Verified
                          </Badge>
                        </TooltipTrigger>
                        <TooltipContent>Verified account</TooltipContent>
                      </Tooltip>
                    )}
                    {mockUser.isPro && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Badge variant="outline" className="gap-1">
                            <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                            Pro
                          </Badge>
                        </TooltipTrigger>
                        <TooltipContent>Pro subscription</TooltipContent>
                      </Tooltip>
                    )}
                  </div>
                  <p className="text-muted-foreground mt-1">@{mockUser.username}</p>
                  {mockUser.location && (
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {mockUser.location}
                    </p>
                  )}
                  {mockUser.website && (
                    <a href={mockUser.website} target="_blank" rel="noopener noreferrer" className="text-sm text-soundcloud-green hover:underline flex items-center gap-1 mt-1">
                      <Globe className="h-3.5 w-3.5" />
                      {mockUser.website.replace(/^https?:\/\//, "")}
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2 lg:ml-4">
                  <Button variant="soundcloud" onClick={handleFollow} className="gap-2">
                    {isFollowing ? (
                      <>
                        <User className="h-4 w-4" />
                        Following
                      </>
                    ) : (
                      <>
                        <User className="h-4 w-4" />
                        Follow
                      </>
                    )}
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label="More options">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>More options</TooltipContent>
                  </Tooltip>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground">
                <Link to={`@${mockUser.username}/followers`} className="hover:text-foreground transition-colors flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{formatNumber(mockUser.followersCount)} followers</span>
                </Link>
                <Link to={`@${mockUser.username}/following`} className="hover:text-foreground transition-colors flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{formatNumber(mockUser.followingsCount)} following</span>
                </Link>
                <span className="flex items-center gap-1">
                  <Music className="h-4 w-4" />
                  <span>{mockUser.tracksCount} tracks</span>
                </span>
              </div>
            </div>
          </div>

          {mockUser.bio && (
            <div className="mt-6 mx-auto max-w-screen-2xl">
              <p className="whitespace-pre-wrap text-sm">{mockUser.bio}</p>
            </div>
          )}
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-4">
          <TabsTrigger value="tracks">
            <Music className="h-4 w-4 mr-2" />
            Tracks
          </TabsTrigger>
          <TabsTrigger value="likes">
            <Heart className="h-4 w-4 mr-2" />
            Likes
          </TabsTrigger>
          <TabsTrigger value="playlists">
            <ListMusic className="h-4 w-4 mr-2" />
            Playlists
          </TabsTrigger>
          <TabsTrigger value="reposts">
            <Share2 className="h-4 w-4 mr-2" />
            Reposts
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tracks">
          {mockTracks.length === 0 ? (
            <EmptyState title="No tracks yet" description="This user hasn't uploaded any tracks" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {mockTracks.map((track, index) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <TrackCard track={track} showUser={false} />
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="likes">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {mockTracks.slice(0, 4).map((track, index) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <TrackCard track={{ ...track, isLiked: true }} showUser={true} />
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="playlists">
          {mockPlaylists.length === 0 ? (
            <EmptyState title="No playlists" description="This user hasn't created any playlists" />
          ) : (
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
            </div>
          )}
        </TabsContent>

        <TabsContent value="reposts">
          <EmptyState title="No reposts" description="This user hasn't reposted any tracks" />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="text-center py-16">
      <Music className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
      <h2 className="text-xl font-medium mb-2">{title}</h2>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}

function PlaylistCard({ playlist }: { playlist: typeof mockPlaylists[0] }) {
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
          <span>{playlist.trackCount} tracks</span>
          <span>•</span>
          <span>{Math.floor(playlist.duration / 60)} min</span>
        </div>
      </CardContent>
    </Card>
  )
}

function Link({ to, children, ...props }: { to: string; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href={to} {...props}>{children}</a>
}

function Check({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function Star({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}