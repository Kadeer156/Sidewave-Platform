"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  Shuffle,
  Heart,
  ListMusic,
  Mic,
  Search,
  ChevronUp,
} from "lucide-react"
import { usePlayerStore } from "@/store/player"
import { formatDuration } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"

export function PlayerBar() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    repeatMode,
    isShuffled,
    setIsPlaying,
    setCurrentTime,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeatMode,
    playNext,
    playPrevious,
    queue,
    queueIndex,
  } = usePlayerStore()

  const [showQueue, setShowQueue] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (duration > 0) {
      setProgress((currentTime / duration) * 100)
    }
  }, [currentTime, duration])

  const handleProgressChange = (value: number[]) => {
    const newProgress = value[0]
    setProgress(newProgress)
    if (duration > 0) {
      setCurrentTime((newProgress / 100) * duration)
    }
  }

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0] / 100)
  }

  if (!currentTrack) {
    return null
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className={cn(
          "fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-t border-border",
          "transition-all duration-300"
        )}
      >
        <div className="mx-auto max-w-screen-2xl px-4">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <Link
                to={`/track/${currentTrack.id}`}
                className="relative h-12 w-12 shrink-0 rounded-lg overflow-hidden"
                aria-label="View track"
              >
                <ImageWithFallback
                  src={currentTrack.artworkUrl}
                  alt={currentTrack.title}
                  className="h-full w-full rounded-lg object-cover"
                />
                <AnimatePresence mode="wait">
                  {isPlaying && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/30 flex items-center justify-center"
                    >
                      <div className="flex gap-1 items-end h-6 px-1">
                        {[1, 2, 3, 4].map((i) => (
                          <motion.div
                            key={i}
                            className="w-1 bg-soundcloud-green rounded"
                            animate={{ height: [4, 16, 4] }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: i * 0.1,
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Link>
              <div className="min-w-0">
                <Link
                  to={`/track/${currentTrack.id}`}
                  className="font-medium truncate block hover:text-soundcloud-green transition-colors"
                >
                  {currentTrack.title}
                </Link>
                <Link
                  to={`@${currentTrack.user.username}`}
                  className="text-xs text-muted-foreground truncate block hover:text-soundcloud-green transition-colors"
                >
                  {currentTrack.user.displayName}
                </Link>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1.5 flex-1 max-w-md">
              <div className="flex items-center gap-4">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={toggleShuffle}
                      className={cn(
                        "text-muted-foreground hover:text-foreground",
                        isShuffled && "text-soundcloud-green"
                      )}
                      aria-label="Shuffle"
                    >
                      <Shuffle className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Shuffle</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={playPrevious} aria-label="Previous">
                      <SkipBack className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Previous</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="soundcloud"
                      size="xl"
                      onClick={() => setIsPlaying(!isPlaying)}
                      aria-label={isPlaying ? "Pause" : "Play"}
                      className="shadow-lg shadow-soundcloud-green/30"
                    >
                      {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{isPlaying ? "Pause" : "Play"}</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={playNext} aria-label="Next">
                      <SkipForward className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Next</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={cycleRepeatMode}
                      className={cn(
                        "text-muted-foreground hover:text-foreground",
                        repeatMode !== "off" && "text-soundcloud-green"
                      )}
                      aria-label={`Repeat: ${repeatMode}`}
                    >
                      <Repeat className="h-4 w-4" />
                      {repeatMode === "one" && (
                        <span className="absolute -top-1 -right-1 text-[8px] font-bold">1</span>
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    Repeat: {repeatMode === "off" ? "Off" : repeatMode === "all" ? "All" : "One"}
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className="flex items-center gap-2 w-full max-w-xs">
                <span className="text-xs text-muted-foreground tabular-nums w-10 text-right">
                  {formatDuration(currentTime)}
                </span>
                <Slider
                  value={[progress]}
                  onValueChange={handleProgressChange}
                  max={100}
                  step={0.1}
                  className="flex-1 h-1.5"
                  aria-label="Playback progress"
                />
                <span className="text-xs text-muted-foreground tabular-nums w-10">
                  {formatDuration(duration)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 justify-end min-w-0 flex-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn("text-muted-foreground hover:text-foreground", currentTrack.isLiked && "text-soundcloud-green")}
                    onClick={() => {
                      // Toggle like
                    }}
                    aria-label={currentTrack.isLiked ? "Unlike" : "Like"}
                  >
                    <Heart className={cn("h-5 w-5", currentTrack.isLiked && "fill-current")} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Like</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" aria-label="Repost">
                    <ListMusic className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Repost</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" aria-label="Add to queue">
                    <Mic className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Add to queue</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" aria-label="Share">
                    <Search className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Share</TooltipContent>
              </Tooltip>

              <div className="flex items-center gap-1.5 w-24 max-w-[100px]">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={toggleMute}
                      className="text-muted-foreground hover:text-foreground"
                      aria-label={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{isMuted ? "Unmute" : "Mute"}</TooltipContent>
                </Tooltip>
                <Slider
                  value={[isMuted ? 0 : volume * 100]}
                  onValueChange={handleVolumeChange}
                  max={100}
                  step={1}
                  className="h-1.5 flex-1"
                  aria-label="Volume"
                />
              </div>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowQueue(!showQueue)}
                    className={cn("text-muted-foreground hover:text-foreground", showQueue && "text-soundcloud-green")}
                    aria-label="Queue"
                  >
                    <ChevronUp className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Queue</TooltipContent>
              </Tooltip>
            </div>
          </div>

          <AnimatePresence>
            {showQueue && queue.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-border bg-background/95 backdrop-blur-sm px-4 pb-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Queue ({queue.length})
                  </span>
                  <Button variant="ghost" size="sm" className="text-xs">
                    Clear
                  </Button>
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {queue.map((track, index) => (
                    <div
                      key={track.id}
                      className={cn(
                        "flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-accent cursor-pointer transition-colors",
                        index === queueIndex && "bg-soundcloud-green/10"
                      )}
                      onClick={() => usePlayerStore.getState().setQueue(queue, index)}
                    >
                      <ImageWithFallback src={track.artworkUrl} alt="" className="h-10 w-10 rounded object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className={cn("text-sm truncate font-medium", index === queueIndex && "text-soundcloud-green")}>
                          {track.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">{track.user.displayName}</p>
                      </div>
                      {index === queueIndex && (
                        <motion.div
                          className="flex gap-1 items-end h-5"
                          animate={{ height: [4, 16, 4] }}
                          transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
                        >
                          {[1, 2, 3].map((i) => (
                            <div key={i} className="w-1 bg-soundcloud-green rounded" style={{ animationDelay: `${i * 100}ms` }} />
                          ))}
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}