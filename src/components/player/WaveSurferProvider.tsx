"use client"

import { createContext, useContext, ReactNode, useEffect, useRef } from "react"
import WaveSurfer from "wavesurfer.js"

interface WaveSurferContextType {
  createWaveform: (container: HTMLElement, options?: WaveSurferOptions) => WaveSurfer | null
}

interface WaveSurferOptions {
  url?: string
  peaks?: number[]
  duration?: number
  waveColor?: string
  progressColor?: string
  cursorColor?: string
  barWidth?: number
  barGap?: number
  barRadius?: number
  height?: number
  interact?: boolean
  hideScrollbar?: boolean
  normalize?: boolean
}

const WaveSurferContext = createContext<WaveSurferContextType | null>(null)

export function useWaveSurfer() {
  const context = useContext(WaveSurferContext)
  if (!context) {
    throw new Error("useWaveSurfer must be used within a WaveSurferProvider")
  }
  return context
}

export function WaveSurferProvider({ children }: { children: ReactNode }) {
  const instancesRef = useRef<Map<string, WaveSurfer>>(new Map())

  const createWaveform = (container: HTMLElement, options: WaveSurferOptions = {}) => {
    const id = `waveform-${Math.random().toString(36).substr(2, 9)}`
    container.dataset.waveformId = id
    const { url, peaks, ...waveOptions } = options

    const wavesurfer = WaveSurfer.create({
      container,
      waveColor: options.waveColor || "hsl(var(--sc-silver))",
      progressColor: options.progressColor || "hsl(var(--sc-green))",
      cursorColor: options.cursorColor || "hsl(var(--sc-green))",
      barWidth: options.barWidth || 2,
      barGap: options.barGap || 1,
      barRadius: options.barRadius || 2,
      height: options.height || 60,
      interact: options.interact ?? true,
      hideScrollbar: options.hideScrollbar ?? true,
      normalize: options.normalize ?? true,
      ...waveOptions,
      ...(peaks ? { peaks: [peaks] } : {}),
    })

    if (url) {
      void wavesurfer.load(url, peaks ? [peaks] : undefined, options.duration)
    }

    instancesRef.current.set(id, wavesurfer)
    return wavesurfer
  }

  useEffect(() => {
    return () => {
      instancesRef.current.forEach((instance) => instance.destroy())
      instancesRef.current.clear()
    }
  }, [])

  return (
    <WaveSurferContext.Provider value={{ createWaveform }}>
      {children}
    </WaveSurferContext.Provider>
  )
}