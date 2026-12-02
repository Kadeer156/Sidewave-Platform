export interface User {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  headerUrl: string
  bio: string
  location: string
  website: string
  followersCount: number
  followingsCount: number
  tracksCount: number
  isVerified: boolean
  isPro: boolean
  createdAt: string
  isFollowing: boolean
}

export interface Track {
  id: string
  title: string
  description: string
  artworkUrl: string
  waveformUrl: string
  streamUrl: string
  duration: number
  genre: string
  tags: string[]
  playbackCount: number
  likesCount: number
  repostsCount: number
  commentsCount: number
  downloadCount: number
  isLiked: boolean
  isReposted: boolean
  isDownloadable: boolean
  createdAt: string
  user: User
  license: 'all-rights-reserved' | 'cc-by' | 'cc-by-sa' | 'cc-by-nd' | 'cc-by-nc' | 'cc-by-nc-sa' | 'cc-by-nc-nd' | 'public-domain'
  bpm: number | null
  key: string | null
}

export interface Comment {
  id: string
  body: string
  createdAt: string
  user: User
  trackId: string
  timestamp: number
  likesCount: number
  isLiked: boolean
  replies: Comment[]
}

export interface Playlist {
  id: string
  title: string
  description: string
  artworkUrl: string
  tracks: Track[]
  user: User
  isLiked: boolean
  createdAt: string
  updatedAt: string
}

export interface SearchResults {
  tracks: Track[]
  users: User[]
  playlists: Playlist[]
  albums: Playlist[]
}

export interface WaveformData {
  peaks: number[]
  duration: number
  sampleRate: number
}

export interface PlayerState {
  currentTrack: Track | null
  queue: Track[]
  queueIndex: number
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  repeatMode: 'off' | 'all' | 'one'
  isShuffled: boolean
}

export interface Notification {
  id: string
  type: 'like' | 'repost' | 'follow' | 'comment' | 'mention'
  user: User
  track?: Track
  comment?: Comment
  createdAt: string
  isRead: boolean
}