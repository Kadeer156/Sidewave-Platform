import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Track, PlayerState } from '../types'

interface PlayerStore extends PlayerState {
  setCurrentTrack: (track: Track | null) => void
  setQueue: (tracks: Track[], index?: number) => void
  playNext: () => void
  playPrevious: () => void
  setIsPlaying: (isPlaying: boolean) => void
  setCurrentTime: (time: number) => void
  setDuration: (duration: number) => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  toggleShuffle: () => void
  cycleRepeatMode: () => void
  addToQueue: (track: Track) => void
  removeFromQueue: (index: number) => void
  clearQueue: () => void
  seekTo: (time: number) => void
}

const initialState: PlayerState = {
  currentTrack: null,
  queue: [],
  queueIndex: -1,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.8,
  isMuted: false,
  repeatMode: 'off',
  isShuffled: false,
}

export const usePlayerStore = create<PlayerStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      setCurrentTrack: (track) => set({ currentTrack: track }),
      
      setQueue: (tracks, index = 0) => {
        const track = tracks[index] || null
        set({ queue: tracks, queueIndex: index, currentTrack: track })
      },
      
      playNext: () => {
        const { queue, queueIndex, repeatMode, isShuffled } = get()
        if (queue.length === 0) return
        
        let nextIndex = queueIndex + 1
        
        if (nextIndex >= queue.length) {
          if (repeatMode === 'all') {
            nextIndex = 0
          } else {
            return
          }
        }
        
        if (isShuffled) {
          nextIndex = Math.floor(Math.random() * queue.length)
        }
        
        set({ queueIndex: nextIndex, currentTrack: queue[nextIndex], currentTime: 0 })
      },
      
      playPrevious: () => {
        const { queue, queueIndex, currentTime, isShuffled } = get()
        if (queue.length === 0) return
        
        if (currentTime > 3) {
          set({ currentTime: 0 })
          return
        }
        
        let prevIndex = queueIndex - 1
        if (prevIndex < 0) prevIndex = queue.length - 1
        if (isShuffled) prevIndex = Math.floor(Math.random() * queue.length)
        
        set({ queueIndex: prevIndex, currentTrack: queue[prevIndex], currentTime: 0 })
      },
      
      setIsPlaying: (isPlaying) => set({ isPlaying }),
      
      setCurrentTime: (currentTime) => set({ currentTime }),
      
      setDuration: (duration) => set({ duration }),
      
      setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),
      
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
      
      toggleShuffle: () => set((state) => ({ isShuffled: !state.isShuffled })),
      
      cycleRepeatMode: () => set((state) => {
        const modes: PlayerState['repeatMode'][] = ['off', 'all', 'one']
        const currentIndex = modes.indexOf(state.repeatMode)
        return { repeatMode: modes[(currentIndex + 1) % modes.length] }
      }),
      
      addToQueue: (track) => set((state) => ({
        queue: [...state.queue, track],
        queueIndex: state.queueIndex === -1 ? 0 : state.queueIndex,
        currentTrack: state.currentTrack || track,
      })),
      
      removeFromQueue: (index) => set((state) => {
        const newQueue = state.queue.filter((_, i) => i !== index)
        let newIndex = state.queueIndex
        if (index < state.queueIndex) newIndex--
        else if (index === state.queueIndex && newQueue.length > 0) {
          newIndex = Math.min(newIndex, newQueue.length - 1)
        }
        return {
          queue: newQueue,
          queueIndex: newIndex,
          currentTrack: newQueue[newIndex] || null,
        }
      }),
      
      clearQueue: () => set({ queue: [], queueIndex: -1, currentTrack: null }),
      
      seekTo: (time) => set({ currentTime: time }),
    }),
    {
      name: 'soundcloud-player',
      partialize: (state) => ({
        volume: state.volume,
        isMuted: state.isMuted,
        repeatMode: state.repeatMode,
        isShuffled: state.isShuffled,
      }),
    }
  )
)