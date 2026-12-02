const coverArt = [
  "photo-1470225620780-dba8ba36b745",
  "photo-1507838153414-b4b713384ebf",
  "photo-1511671782779-c97d3d27a1d4",
  "photo-1459749411175-04bf5292ceea",
]

const profilePhotos = [
  "photo-1472099645785-5658abf4ff4e",
  "photo-1507003211169-0a1dd7228f2d",
  "photo-1494790108377-be9c29b29330",
  "photo-1500648767791-00dcc994a43e",
]

export function getDemoCoverArt(index: number, size = 400) {
  const photo = coverArt[Math.abs(index) % coverArt.length]
  return `https://images.unsplash.com/${photo}?w=${size}&h=${size}&fit=crop`
}

export function getDemoAvatar(index: number, size = 100) {
  const photo = profilePhotos[Math.abs(index) % profilePhotos.length]
  return `https://images.unsplash.com/${photo}?w=${size}&h=${size}&fit=crop`
}
