"use client"

import { useEffect, useRef } from "react"
import { useWaveSurfer } from "./WaveSurferProvider"
import { cn } from "@/lib/utils"

interface WaveformProps {
  url?: string
  peaks?: number[]
  duration?: number
  className?: string
  height?: number
  waveColor?: string
  progressColor?: string
  barWidth?: number
  barGap?: number
  interact?: boolean
  onReady?: (wavesurfer: any) => void
}

export function Waveform({
  url,
  peaks,
  duration,
  className,
  height = 60,
  waveColor,
  progressColor,
  barWidth = 2,
  barGap = 1,
  interact = false,
  onReady,
}: WaveformProps) {
  const { createWaveform } = useWaveSurfer()
  const containerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!containerRef.current) return

    const ws = createWaveform(containerRef.current, {
      url,
      peaks,
      duration,
      height,
      waveColor,
      progressColor,
      barWidth,
      barGap,
      interact,
    })

    if (ws) {
      onReady?.(ws)
    }

    return () => {
      if (ws) {
        ws.destroy()
      }
    }
  }, [createWaveform, url, peaks, duration, height, waveColor, progressColor, barWidth, barGap, interact, onReady])

  return (
    <div
      ref={containerRef}
      className={cn("w-full", className)}
      style={{ height }}
      role="img"
      aria-label="Audio waveform"
    />
  )
}

interface MiniWaveformProps {
  peaks: number[]
  className?: string
  height?: number
  color?: string
  playedProgress?: number
}

export function MiniWaveform({ peaks, className, height = 40, color = "hsl(var(--sc-silver))", playedProgress = 0 }: MiniWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || peaks.length === 0) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const width = canvas.offsetWidth
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    const barWidth = 2
    const barGap = 1
    const totalBars = peaks.length
    const startIndex = Math.floor((1 - playedProgress) * totalBars * 0.5)

    ctx.fillStyle = color

    for (let i = 0; i < totalBars; i++) {
      const x = i * (barWidth + barGap)
      const peak = peaks[i]
      const barHeight = peak * height
      const y = (height - barHeight) / 2

      if (i < startIndex || i > totalBars - startIndex) {
        ctx.fillStyle = "hsl(var(--sc-green))"
      } else {
        ctx.fillStyle = color
      }

      ctx.fillRect(x, y, barWidth, barHeight)
    }
  }, [peaks, height, color, playedProgress])

  return (
    <canvas
      ref={canvasRef}
      className={cn("w-full", className)}
      height={height}
      style={{ width: "100%" }}
      aria-hidden="true"
    />
  )
}

interface StaticWaveformProps {
  peaks: number[]
  className?: string
  height?: number
  color?: string
  progress?: number
}

export function StaticWaveform({ peaks, className, height = 60, color = "hsl(var(--sc-silver))", progress = 0 }: StaticWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || peaks.length === 0) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const width = canvas.offsetWidth
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    const barWidth = 2
    const barGap = 1
    const playedBars = Math.floor(peaks.length * progress)

    for (let i = 0; i < peaks.length; i++) {
      const x = i * (barWidth + barGap)
      const peak = peaks[i]
      const barHeight = peak * height
      const y = (height - barHeight) / 2

      ctx.fillStyle = i < playedBars ? "hsl(var(--sc-green))" : color
      ctx.fillRect(x, y, barWidth, barHeight)
    }
  }, [peaks, height, color, progress])

  return (
    <canvas
      ref={canvasRef}
      className={cn("w-full", className)}
      height={height}
      style={{ width: "100%" }}
      aria-hidden="true"
    />
  )
}