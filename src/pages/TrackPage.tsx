"use client"

import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  Play,
  Pause,
  Heart,
  ListMusic,
  Share2,
  Download,
  MoreHorizontal,
  ChevronRight,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  MessageSquare,
  Clock,
  User,
  Music,
  Tag,
} from "lucide-react"
import { usePlayerStore } from "@/store/player"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Waveform } from "@/components/player/Waveform"
import { cn, formatDuration, formatNumber, formatDate } from "@/lib/utils"
import type { Track, Comment } from "@/types"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"
import { getDemoAvatar, getDemoCoverArt } from "@/lib/demo-images"

const mockTrack: Track = {
  id: "1",
  title: "Midnight Dreams",
  description: "A chill electronic track perfect for late night coding sessions. This track was inspired by the quiet hours of the night when creativity flows freely. Hope you enjoy listening!",
  artworkUrl: "https://images.unsplash.com/photo-1470225620780?w=400&h=400&fit=crop",
  waveformUrl: "",
  streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  duration: 245,
  genre: "Electronic",
  tags: ["chill", "electronic", "ambient", "downtempo"],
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
    website: "https://midnightproducer.com",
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
}

const mockComments: Comment[] = Array.from({ length: 5 }, (_, i) => ({
  id: `comment-${i + 1}`,
  body: `This track is amazing! ${i === 0 ? "Love the vibe." : i === 1 ? "Perfect for studying." : i === 2 ? "The drop at 2:30 is incredible." : i === 3 ? "Been listening on repeat." : "Masterpiece!"}`,
  createdAt: new Date(Date.now() - i * 86400000).toISOString(),
  user: {
    id: `uc${i + 1}`,
    username: `user${i + 1}`,
    displayName: `User ${i + 1}`,
    avatarUrl: getDemoAvatar(i),
    headerUrl: "",
    bio: "",
    location: "",
    website: "",
    followersCount: 100,
    followingsCount: 50,
    tracksCount: 5,
    isVerified: false,
    isPro: true,
    createdAt: "2022-01-01T00:00:00Z",
    isFollowing: false,
  },
  trackId: "1",
  timestamp: 45 + i * 30,
  likesCount: Math.floor(Math.random() * 50),
  isLiked: false,
  replies: [],
}))

const mockRelatedTracks: Track[] = Array.from({ length: 6 }, (_, i) => ({
  id: `related-${i + 1}`,
  title: `Related Track ${i + 1}`,
  description: "Related track",
  artworkUrl: getDemoCoverArt(i),
  waveformUrl: "",
  streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  duration: 180 + i * 30,
  genre: "Electronic",
  tags: [],
  playbackCount: Math.floor(Math.random() * 50000),
  likesCount: Math.floor(Math.random() * 2000),
  repostsCount: Math.floor(Math.random() * 300),
  commentsCount: Math.floor(Math.random() * 20),
  downloadCount: Math.floor(Math.random() * 20),
  isLiked: false,
  isReposted: false,
  isDownloadable: true,
  createdAt: "2024-01-15T10:00:00Z",
  user: {
    id: `ru${i + 1}`,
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

const mockPeaks = Array.from({ length: 200 }, () => Math.random() * 0.8 + 0.1)

export function TrackPage() {
  const { id } = useParams<{ id: string }>()
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    setIsPlaying,
    setCurrentTime,
    setVolume,
    toggleMute,
    playNext,
    playPrevious,
    setQueue,
  } = usePlayerStore()

  const [showComments, setShowComments] = useState(true)
  const [commentText, setCommentText] = useState("")
  const [waveformProgress, setWaveformProgress] = useState(0)

  const track = currentTrack && currentTrack.id === id ? currentTrack : mockTrack
  const isCurrentTrack = track === currentTrack
  const playState = isCurrentTrack ? isPlaying : false
  const playTime = isCurrentTrack ? currentTime : 0
  const trackDuration = isCurrentTrack ? duration : track.duration

  useEffect(() => {
    if (trackDuration > 0) {
      setWaveformProgress(playTime / trackDuration)
    }
  }, [playTime, trackDuration])

  const handlePlay = () => {
    if (isCurrentTrack) {
      setIsPlaying(!playState)
    } else {
      setQueue([track], 0)
    }
  }

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0] / 100)
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const progress = (e.clientX - rect.left) / rect.width
    setCurrentTime(progress * trackDuration)
    setWaveformProgress(progress)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4" aria-label="Breadcrumb">
            <a href="/" className="hover:text-foreground transition-colors">Home</a>
            <ChevronRight className="h-4 w-4" />
            <a href={`@${track.user.username}`} className="hover:text-foreground transition-colors">@{track.user.username}</a>
            <ChevronRight className="h-4 w-4" />
            <span className="truncate max-w-[200px]">{track.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            <div className="relative aspect-square w-full max-w-lg lg:max-w-none lg:w-96 rounded-xl overflow-hidden">
              <ImageWithFallback src={track.artworkUrl} alt={track.title} className="h-full w-full object-cover" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="outline">{track.genre}</Badge>
                {track.bpm && <Badge variant="outline">{track.bpm} BPM</Badge>}
                {track.key && <Badge variant="outline">{track.key}</Badge>}
                {track.isDownloadable && <Badge variant="soundcloud">Free Download</Badge>}
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">{track.title}</h1>

              <div className="flex flex-wrap items-center gap-4 mb-4">
                <Link to={`@${track.user.username}`} className="flex items-center gap-2 group">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={track.user.avatarUrl} alt={track.user.displayName} />
                    <AvatarFallback>{track.user.displayName[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium group-hover:text-soundcloud-green transition-colors">{track.user.displayName}</p>
                    <p className="text-sm text-muted-foreground">@{track.user.username}</p>
                  </div>
                  {track.user.isVerified && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Badge variant="soundcloud" className="gap-1 ml-1">
                          <Check className="h-3 w-3" />
                          Verified
                        </Badge>
                      </TooltipTrigger>
                      <TooltipContent>Verified account</TooltipContent>
                    </Tooltip>
                  )}
                </Link>

                <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                  <span className="flex items-center gap-1">
                    <Play className="h-3.5 w-3.5" />
                    {formatNumber(track.playbackCount)} plays
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="h-3.5 w-3.5" />
                    {formatNumber(track.likesCount)} likes
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDate(track.createdAt)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-4">
                {track.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="gap-1">
                    <Tag className="h-3 w-3" />
                    {tag}
                  </Badge>
                ))}
              </div>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{track.description}</p>

              <div className="flex flex-wrap items-center gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant={track.isLiked ? "soundcloud" : "outline"}
                      size="lg"
                      className="gap-2"
                      onClick={() => {}}
                    >
                      <Heart className={cn("h-5 w-5", track.isLiked && "fill-current")} />
                      <span>{formatNumber(track.likesCount)}</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Like</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="lg" className="gap-2" onClick={() => {}}>
                      <ListMusic className="h-5 w-5" />
                      <span>{formatNumber(track.repostsCount)}</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Repost</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="lg" className="gap-2" onClick={() => setShowComments(!showComments)}>
                      <MessageSquare className="h-5 w-5" />
                      <span>{formatNumber(track.commentsCount)}</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Comments</TooltipContent>
                </Tooltip>

                {track.isDownloadable && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="lg" className="gap-2" onClick={() => {}}>
                        <Download className="h-5 w-5" />
                        Download
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Download</TooltipContent>
                  </Tooltip>
                )}

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="lg" className="gap-2" onClick={() => {}}>
                      <Share2 className="h-5 w-5" />
                      Share
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Share</TooltipContent>
                </Tooltip>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" aria-label="More options">
                          <MoreHorizontal className="h-5 w-5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>More options</TooltipContent>
                    </Tooltip>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel className="font-medium">{track.title}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Add to playlist</DropdownMenuItem>
                    <DropdownMenuItem>Add to queue</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Share</DropdownMenuItem>
                    <DropdownMenuItem>Embed</DropdownMenuItem>
                    {track.isDownloadable && <DropdownMenuItem>Download</DropdownMenuItem>}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">Report</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative">
            <div className="aspect-video w-full rounded-xl bg-muted overflow-hidden relative">
              <Waveform
                peaks={mockPeaks}
                duration={track.duration}
                height={200}
                waveColor="hsl(var(--sc-silver))"
                progressColor="hsl(var(--sc-green))"
                interact
                onReady={(ws) => {
                  if (isCurrentTrack && playState) {
                    ws.play()
                  }
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center gap-4">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" onClick={playPrevious} aria-label="Previous">
                        <SkipBack className="h-5 w-5 text-white" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Previous</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="soundcloud"
                        size="xl"
                        onClick={handlePlay}
                        className="shadow-lg shadow-soundcloud-green/40"
                        aria-label={playState ? "Pause" : "Play"}
                      >
                        {playState ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>{playState ? "Pause" : "Play"}</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" onClick={playNext} aria-label="Next">
                        <SkipForward className="h-5 w-5 text-white" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Next</TooltipContent>
                  </Tooltip>

                  <div className="flex-1 flex items-center gap-2 text-white">
                    <span className="text-sm tabular-nums w-12 text-right">{formatDuration(playTime)}</span>
                    <div className="flex-1 h-1.5 bg-white/30 rounded-full relative cursor-pointer" onClick={handleSeek}>
                      <div
                        className="h-full bg-soundcloud-green rounded-full transition-all duration-75"
                        style={{ width: `${waveformProgress * 100}%` }}
                      />
                    </div>
                    <span className="text-sm tabular-nums w-12">{formatDuration(trackDuration)}</span>
                  </div>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleMute}
                        className="text-white hover:text-soundcloud-green"
                        aria-label={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>{isMuted ? "Unmute" : "Mute"}</TooltipContent>
                  </Tooltip>

                  <Slider
                    value={[isMuted ? 0 : volume * 100]}
                    onValueChange={handleVolumeChange}
                    max={100}
                    step={1}
                    className="w-24 h-1.5"
                    aria-label="Volume"
                  />
                </div>
              </div>
            </div>
          </div>

          {showComments && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Comments ({track.commentsCount})
              </h2>

              <div className="flex gap-3 p-4 bg-muted rounded-xl">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" alt="You" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Write a comment..."
                    className="w-full bg-background border-none focus:outline-none resize-none text-sm min-h-[40px] max-h-32"
                    rows={2}
                  />
                  <div className="flex items-center justify-end gap-2 mt-2">
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Music className="h-3.5 w-3.5" />
                      Add timestamp
                    </Button>
                    <Button variant="soundcloud" size="sm" disabled={!commentText.trim()}>
                      Comment
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {mockComments.map((comment) => (
                  <CommentItem key={comment.id} comment={comment} />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <ListMusic className="h-5 w-5" />
                Up next
              </h3>
              <div className="space-y-2">
                {mockRelatedTracks.slice(0, 5).map((relatedTrack, index) => (
                  <RelatedTrackItem
                    key={relatedTrack.id}
                    track={relatedTrack}
                    index={index + 1}
                    isPlaying={isCurrentTrack && playState && currentTrack?.id === relatedTrack.id}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <User className="h-5 w-5" />
                More from {track.user.displayName}
              </h3>
              <div className="space-y-2">
                {mockRelatedTracks.slice(0, 3).map((relatedTrack) => (
                  <RelatedTrackItem
                    key={relatedTrack.id}
                    track={relatedTrack}
                    isPlaying={false}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function CommentItem({ comment }: { comment: Comment }) {
  const timestamp = comment.timestamp
  const timestampStr = timestamp ? `${Math.floor(timestamp / 60)}:${(timestamp % 60).toString().padStart(2, '0')}` : ""

  return (
    <div className="flex gap-3">
      <Avatar className="h-10 w-10 shrink-0">
        <AvatarImage src={comment.user.avatarUrl} alt={comment.user.displayName} />
        <AvatarFallback>{comment.user.displayName[0]}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Link to={`@${comment.user.username}`} className="font-medium hover:text-soundcloud-green transition-colors">
            {comment.user.displayName}
          </Link>
          {timestamp && (
            <a href="#" className="text-sm text-soundcloud-green hover:underline flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {timestampStr}
            </a>
          )}
          <span className="text-xs text-muted-foreground">{formatDate(comment.createdAt)}</span>
        </div>
        <p className="mt-1 text-sm">{comment.body}</p>
        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
          <Button variant="ghost" size="icon" className="gap-1 h-7 px-2">
            <Heart className="h-3.5 w-3.5" />
            {comment.likesCount}
          </Button>
          <Button variant="ghost" size="icon" className="gap-1 h-7 px-2">
            <MessageSquare className="h-3.5 w-3.5" />
            Reply
          </Button>
        </div>
      </div>
    </div>
  )
}

function RelatedTrackItem({ track, index, isPlaying }: { track: Track; index?: number; isPlaying: boolean }) {
  return (
    <div className="group flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors cursor-pointer">
      {index && <span className="text-sm font-medium text-muted-foreground w-6 text-right">{index}</span>}
      <Link to={`/track/${track.id}`} className="relative h-14 w-14 shrink-0 rounded-lg overflow-hidden">
        <ImageWithFallback src={track.artworkUrl} alt="" className="h-full w-full object-cover" />
        <AnimatePresence mode="wait">
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 flex items-center justify-center"
            >
              <div className="flex gap-1 items-end h-5 px-1">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-soundcloud-green rounded"
                    animate={{ height: [3, 10, 3] }}
                    transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {!isPlaying && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Play className="h-5 w-5 text-white" />
          </div>
        )}
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/track/${track.id}`} className="font-medium text-sm truncate block hover:text-soundcloud-green transition-colors group-hover:underline">
          {track.title}
        </Link>
        <Link to={`@${track.user.username}`} className="text-xs text-muted-foreground truncate block hover:text-soundcloud-green transition-colors">
          {track.user.displayName}
        </Link>
      </div>
      <span className="text-xs text-muted-foreground">{formatDuration(track.duration)}</span>
    </div>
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