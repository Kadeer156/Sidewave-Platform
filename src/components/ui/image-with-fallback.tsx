import { useEffect, useState } from "react"
import fallbackArtwork from "@/assets/cover-fallback.svg"

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string
}

export function ImageWithFallback({ src, onError, ...props }: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(!src)

  useEffect(() => {
    setFailed(!src)
  }, [src])

  return (
    <img
      {...props}
      src={failed ? fallbackArtwork : src}
      loading={props.loading ?? "lazy"}
      decoding="async"
      onError={(event) => {
        onError?.(event)
        setFailed(true)
      }}
    />
  )
}
