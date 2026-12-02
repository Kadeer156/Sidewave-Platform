"use client"

import { useEffect, useState } from "react"
import {
  Upload,
  Music,
  X,
  Link as LinkIcon,
  Clock,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"

interface UploadedTrack {
  id: string
  file: File
  title: string
  description: string
  genre: string
  tags: string[]
  artwork: File | null
  privacy: "public" | "private"
  license: string
  buyLink: string
  downloadable: boolean
  status: "pending" | "uploading" | "processing" | "complete" | "error"
  progress: number
  error?: string
}

const genres = [
  "Electronic", "Hip Hop", "Rock", "Pop", "Ambient", "Jazz", "Classical", "Country",
  "Reggae", "Blues", "Folk", "Metal", "Punk", "R&B", "Soul", "Funk", "Disco",
  "House", "Techno", "Trance", "Dubstep", "Drum & Bass", "Trap", "Lo-Fi"
]

const licenses = [
  { value: "all-rights-reserved", label: "All rights reserved" },
  { value: "cc-by", label: "Creative Commons - Attribution" },
  { value: "cc-by-sa", label: "Creative Commons - ShareAlike" },
  { value: "cc-by-nd", label: "Creative Commons - NoDerivatives" },
  { value: "cc-by-nc", label: "Creative Commons - NonCommercial" },
  { value: "cc-by-nc-sa", label: "Creative Commons - NonCommercial ShareAlike" },
  { value: "cc-by-nc-nd", label: "Creative Commons - NonCommercial NoDerivatives" },
  { value: "public-domain", label: "Public Domain" },
]

export function UploadPage() {
  const [tracks, setTracks] = useState<UploadedTrack[]>([])
  const [dragActive, setDragActive] = useState(false)
  const [activeTab, setActiveTab] = useState<string>("upload")

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = Array.from(e.dataTransfer.files).filter(
      (file) => file.type.startsWith("audio/")
    )

    files.forEach((file) => {
      const newTrack: UploadedTrack = {
        id: `track-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        file,
        title: file.name.replace(/\.[^/.]+$/, ""),
        description: "",
        genre: "",
        tags: [],
        artwork: null,
        privacy: "public",
        license: "all-rights-reserved",
        buyLink: "",
        downloadable: true,
        status: "pending",
        progress: 0,
      }
      setTracks((prev) => [...prev, newTrack])
    })
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter((file) =>
      file.type.startsWith("audio/")
    )
    files.forEach((file) => {
      const newTrack: UploadedTrack = {
        id: `track-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        file,
        title: file.name.replace(/\.[^/.]+$/, ""),
        description: "",
        genre: "",
        tags: [],
        artwork: null,
        privacy: "public",
        license: "all-rights-reserved",
        buyLink: "",
        downloadable: true,
        status: "pending",
        progress: 0,
      }
      setTracks((prev) => [...prev, newTrack])
    })
    e.target.value = ""
  }

  const updateTrack = (id: string, updates: Partial<UploadedTrack>) => {
    setTracks((prev) =>
      prev.map((track) => (track.id === id ? { ...track, ...updates } : track))
    )
  }

  const removeTrack = (id: string) => {
    setTracks((prev) => prev.filter((track) => track.id !== id))
  }

  const simulateUpload = (id: string) => {
    updateTrack(id, { status: "uploading", progress: 0 })
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        updateTrack(id, { status: "processing", progress: 100 })
        setTimeout(() => {
          updateTrack(id, { status: "complete", progress: 100 })
        }, 1000)
      } else {
        updateTrack(id, { progress })
      }
    }, 300)
  }

  const handleUploadAll = () => {
    tracks.filter((t) => t.status === "pending").forEach((t) => simulateUpload(t.id))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Upload</h1>
        <p className="text-muted-foreground mt-1">Share your music with the world</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="upload">
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </TabsTrigger>
          <TabsTrigger value="tracks">
            <Music className="h-4 w-4 mr-2" />
            My Tracks
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload">
          <div
            className={cn(
              "relative border-2 border-dashed rounded-xl p-8 text-center transition-colors",
              dragActive
                ? "border-soundcloud-green bg-soundcloud-green/5"
                : "border-border hover:border-soundcloud-green/50"
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              multiple
              accept="audio/*"
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              id="file-upload"
            />
            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-medium mb-2">Drop audio files here or click to browse</h3>
            <p className="text-muted-foreground mb-4">
              Supports: MP3, WAV, FLAC, AIFF, OGG, M4A (max 500MB per file)
            </p>
            <label htmlFor="file-upload" className="inline-flex">
              <Button variant="soundcloud" className="gap-2">
                <Upload className="h-4 w-4" />
                Choose files
              </Button>
            </label>
            <p className="text-xs text-muted-foreground mt-4">
              By uploading, you agree to our <a href="#" className="underline hover:text-foreground">Terms of Service</a> and confirm you own the rights to this content.
            </p>
          </div>

          {tracks.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Upload queue ({tracks.length})</h3>
                <Button variant="soundcloud" onClick={handleUploadAll} disabled={tracks.every((t) => t.status !== "pending")}>
                  Upload all
                </Button>
              </div>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {tracks.map((track) => (
                  <UploadTrackItem
                    key={track.id}
                    track={track}
                    genres={genres}
                    licenses={licenses}
                    onUpdate={updateTrack}
                    onRemove={removeTrack}
                    onUpload={simulateUpload}
                  />
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="tracks">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Your tracks</h3>
              <Button variant="soundcloud" asChild>
                <a href="/upload">Upload new</a>
              </Button>
            </div>
            <p className="text-muted-foreground text-sm">
              Your uploaded tracks will appear here once published.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function UploadTrackItem({
  track,
  genres,
  licenses,
  onUpdate,
  onRemove,
  onUpload,
}: {
  track: UploadedTrack
  genres: string[]
  licenses: { value: string; label: string }[]
  onUpdate: (id: string, updates: Partial<UploadedTrack>) => void
  onRemove: (id: string) => void
  onUpload: (id: string) => void
}) {
  const [tagInput, setTagInput] = useState("")
  const [artworkUrl, setArtworkUrl] = useState<string>()

  useEffect(() => {
    if (!track.artwork) {
      setArtworkUrl(undefined)
      return
    }

    const url = URL.createObjectURL(track.artwork)
    setArtworkUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [track.artwork])

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault()
      onUpdate(track.id, { tags: [...track.tags, tagInput.trim()] })
      setTagInput("")
    }
  }

  const removeTag = (tag: string) => {
    onUpdate(track.id, { tags: track.tags.filter((t) => t !== tag) })
  }

  const handleArtworkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      onUpdate(track.id, { artwork: file })
    }
  }

  const getStatusIcon = () => {
    switch (track.status) {
      case "pending": return <Clock className="h-4 w-4 text-muted-foreground" />
      case "uploading": return <Loader2 className="h-4 w-4 text-soundcloud-green animate-spin" />
      case "processing": return <Loader2 className="h-4 w-4 text-amber-500 animate-spin" />
      case "complete": return <Check className="h-4 w-4 text-green-500" />
      case "error": return <AlertCircle className="h-4 w-4 text-red-500" />
    }
  }

  const getStatusText = () => {
    switch (track.status) {
      case "pending": return "Ready to upload"
      case "uploading": return `Uploading... ${Math.round(track.progress)}%`
      case "processing": return "Processing..."
      case "complete": return "Upload complete"
      case "error": return track.error || "Upload failed"
    }
  }

  return (
    <Card className={cn("overflow-hidden", track.status === "error" && "border-destructive/50")}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="relative h-20 w-20 shrink-0 rounded-lg overflow-hidden bg-muted flex items-center justify-center">
            {track.artwork ? (
              <ImageWithFallback src={artworkUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <Music className="h-8 w-8 text-muted-foreground" />
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleArtworkChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            {track.status === "uploading" || track.status === "processing" ? (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                {getStatusIcon()}
              </div>
            ) : null}
          </div>

          <div className="flex-1 min-w-0 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 space-y-2">
                <Input
                  value={track.title}
                  onChange={(e) => onUpdate(track.id, { title: e.target.value })}
                  placeholder="Track title"
                  className="font-medium text-lg"
                />
                <Textarea
                  value={track.description}
                  onChange={(e) => onUpdate(track.id, { description: e.target.value })}
                  placeholder="Description (optional)"
                  rows={2}
                  className="text-sm"
                />
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={() => onRemove(track.id)} aria-label="Remove track">
                    <X className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Remove</TooltipContent>
              </Tooltip>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <select
                aria-label="Genre"
                value={track.genre}
                onChange={(event) => onUpdate(track.id, { genre: event.target.value })}
                className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {genres.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
              </select>

              <select
                aria-label="License"
                value={track.license}
                onChange={(event) => onUpdate(track.id, { license: event.target.value })}
                className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {licenses.map((license) => <option key={license.value} value={license.value}>{license.label}</option>)}
              </select>

              <select
                aria-label="Privacy"
                value={track.privacy}
                onChange={(event) => onUpdate(track.id, { privacy: event.target.value as UploadedTrack["privacy"] })}
                className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
              </select>

              <div className="flex items-center gap-2">
                <Label className="flex items-center gap-2 cursor-pointer text-sm">
                  <Switch
                    checked={track.downloadable}
                    onCheckedChange={(c) => onUpdate(track.id, { downloadable: c })}
                  />
                  <span>Downloadable</span>
                </Label>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm">Tags</Label>
              <div className="flex flex-wrap gap-2">
                {track.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="gap-1">
                    {tag}
                    <button type="button" onClick={() => removeTag(tag)} className="p-0 hover:text-destructive">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
                <Input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  placeholder="Add tag + Enter"
                  className="w-auto min-w-[150px]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm">Buy link (optional)</Label>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={track.buyLink}
                  onChange={(e) => onUpdate(track.id, { buyLink: e.target.value })}
                  placeholder="https://example.com/buy"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t">
              <div className="flex items-center gap-2">
                {getStatusIcon()}
                <span className="text-sm text-muted-foreground">{getStatusText()}</span>
                {track.status === "uploading" && (
                  <Progress value={track.progress} className="w-32 h-1.5" />
                )}
              </div>
              <div className="flex items-center gap-2">
                {track.status === "pending" && (
                  <Button variant="soundcloud" size="sm" onClick={() => onUpload(track.id)}>
                    Upload
                  </Button>
                )}
                {track.status === "error" && (
                  <Button variant="outline" size="sm" onClick={() => onUpload(track.id)}>
                    Retry
                  </Button>
                )}
                {track.status === "complete" && (
                  <Button variant="ghost" size="sm" onClick={() => onRemove(track.id)}>
                    Remove
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function Check({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function Loader2({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}

function Switch({ checked, onCheckedChange, ...props }: { checked: boolean; onCheckedChange: (checked: boolean) => void } & React.HTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none",
        checked ? "bg-primary" : "bg-input"
      )}
      {...props}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow-ring transition-transform",
          checked ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  )
}

function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)} {...props} />
}
