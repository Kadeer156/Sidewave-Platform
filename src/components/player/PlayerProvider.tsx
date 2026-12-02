"use client"

import { createContext, useContext, ReactNode, useEffect, useRef } from "react"
import { usePlayerStore } from "@/store/player"
import { PlayerBar } from "./PlayerBar"
import { WaveSurferProvider } from "./WaveSurferProvider"

interface PlayerContextType {
  audioRef: React.RefObject<HTMLAudioElement | null>
  wavesurferRef: React.RefObject<any>
}

const PlayerContext = createContext<PlayerContextType | null>(null)

export function usePlayerContext() {
  const context = useContext(PlayerContext)
  if (!context) {
    throw new Error("usePlayerContext must be used within a PlayerProvider")
  }
  return context
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const wavesurferRef = useRef<any>(null)
  const { isPlaying, currentTrack, setCurrentTime, setDuration, volume, isMuted } = usePlayerStore()

  useEffect(() => {
    if (audioRef.current && currentTrack) {
      audioRef.current.src = currentTrack.streamUrl
      audioRef.current.volume = isMuted ? 0 : volume
      
      if (isPlaying) {
        audioRef.current.play().catch(console.error)
      } else {
        audioRef.current.pause()
      }
    }
  }, [currentTrack, isPlaying, volume, isMuted])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime)
    const handleLoadedMetadata = () => setDuration(audio.duration)
    const handleEnded = () => {
      // Play next track
      const { playNext } = usePlayerStore.getState()
      playNext()
    }
    const handleError = (e: Event) => console.error("Audio error:", e)

    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("loadedmetadata", handleLoadedMetadata)
    audio.addEventListener("ended", handleEnded)
    audio.addEventListener("error", handleError)

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata)
      audio.removeEventListener("ended", handleEnded)
      audio.removeEventListener("error", handleError)
    }
  }, [setCurrentTime, setDuration])

  return (
    <PlayerContext.Provider value={{ audioRef, wavesurferRef }}>
      <WaveSurferProvider>
        {children}
        <PlayerBar />
      </WaveSurferProvider>
    </PlayerContext.Provider>
  )
}