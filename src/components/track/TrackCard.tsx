"use client"

import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  Play,
  Pause,
  Heart,
  ListMusic,
  Share2,
  MoreHorizontal,
  Clock,
  Download,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { cn, formatDuration, formatNumber } from "@/lib/utils"
import type { Track } from "@/types"
import { usePlayerStore } from "@/store/player"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"

interface TrackCardProps {
  track: Track
  variant?: "default" | "stream" | "compact"
  showUser?: boolean
  showStats?: boolean
  className?: string
}

export function TrackCard({ track, variant = "default", showUser = true, showStats = true, className }: TrackCardProps) {
  const { currentTrack, isPlaying, setQueue, setIsPlaying } = usePlayerStore()
  const isCurrentTrack = currentTrack?.id === track.id

  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (isCurrentTrack) {
      setIsPlaying(!isPlaying)
    } else {
      setQueue([track], 0)
    }
  }

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    // Toggle like
  }

  const handleRepost = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    // Toggle repost
  }

  if (variant === "compact") {
    return (
      <Link to={`/track/${track.id}`} className={cn("group flex items-center gap-3 rounded-xl border border-transparent p-2 transition-colors hover:border-border hover:bg-card", className)}>
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
          <ImageWithFallback src={track.artworkUrl} alt="" className="h-full w-full object-cover" />
          <AnimatePresence mode="wait">
            {(isCurrentTrack && isPlaying) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/30 flex items-center justify-center"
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
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate group-hover:text-soundcloud-green transition-colors">{track.title}</p>
          <p className="text-xs text-muted-foreground truncate">{track.user.displayName}</p>
        </div>
        {showStats && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{formatNumber(track.playbackCount)}</span>
            <span>{formatDuration(track.duration)}</span>
          </div>
        )}
      </Link>
    )
  }

  return (
    <Card className={cn("group relative overflow-hidden rounded-2xl border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl", className)}>
      <Link to={`/track/${track.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <ImageWithFallback
            src={track.artworkUrl}
            alt={track.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100" />
          
          <div className="absolute bottom-0 left-0 right-0 translate-y-0 p-3 transition-transform duration-300 sm:translate-y-full sm:p-4 sm:group-hover:translate-y-0 sm:group-focus-within:translate-y-0">
            <div className="flex items-center justify-between">
              <Button
                variant="soundcloud"
                size="xl"
                onClick={handlePlay}
                className="shadow-xl shadow-soundcloud-green/40"
                aria-label={isCurrentTrack && isPlaying ? "Pause" : "Play"}
              >
                <AnimatePresence mode="wait">
                  {isCurrentTrack && isPlaying ? (
                    <motion.div
                      key="pause"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                    >
                      <Pause className="h-6 w-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="play"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                    >
                      <Play className="h-6 w-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>

              <div className="flex items-center gap-1">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={cn("text-white/80 hover:text-white", track.isLiked && "text-soundcloud-green fill-current")}
                      onClick={handleLike}
                      aria-label={track.isLiked ? "Unlike" : "Like"}
                    >
                      <Heart className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Like</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white/80 hover:text-white"
                      onClick={handleRepost}
                      aria-label={track.isReposted ? "Undo repost" : "Repost"}
                    >
                      <ListMusic className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Repost</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-white/80 hover:text-white" aria-label="Share">
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Share</TooltipContent>
                </Tooltip>
              </div>
            </div>
          </div>

          {track.isDownloadable && (
            <div className="absolute top-2 right-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="bg-black/50 text-white hover:bg-black/70" aria-label="Download">
                    <Download className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Download</TooltipContent>
              </Tooltip>
            </div>
          )}

          <AnimatePresence mode="wait">
            {isCurrentTrack && isPlaying && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none"
              >
                <div className="flex gap-1 items-end h-8 px-2">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 bg-soundcloud-green rounded"
                      animate={{ height: [6, 24, 6] }}
                      transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Link>

      <CardContent className="p-4 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <Link to={`/track/${track.id}`} className="font-semibold truncate block hover:text-soundcloud-green transition-colors group-hover:underline">
              {track.title}
            </Link>
            {showUser && (
              <Link to={`@${track.user.username}`} className="text-sm text-muted-foreground truncate block mt-1 hover:text-soundcloud-green transition-colors flex items-center gap-1">
                {track.user.isVerified && <span className="text-soundcloud-green" aria-label="Verified">✓</span>}
                {track.user.displayName}
              </Link>
            )}
            {showStats && (
              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatNumber(track.playbackCount)} plays
                </span>
                <span>{formatDuration(track.duration)}</span>
                {track.genre && <span className="hidden sm:inline">{track.genre}</span>}
              </div>
            )}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity" aria-label="More options">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel className="font-medium">{track.title}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLike}>
                <Heart className="mr-2 h-4 w-4" />
                {track.isLiked ? "Unlike" : "Like"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleRepost}>
                <ListMusic className="mr-2 h-4 w-4" />
                {track.isReposted ? "Undo repost" : "Repost"}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </DropdownMenuItem>
              {track.isDownloadable && (
                <DropdownMenuItem>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Delete track</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  )
}