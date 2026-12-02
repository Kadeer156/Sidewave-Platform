import { Routes, Route } from "react-router-dom"
import { Layout } from "@/components/layout/Layout"
import { HomePage } from "@/pages/HomePage"
import { DiscoverPage } from "@/pages/DiscoverPage"
import { SearchPage } from "@/pages/SearchPage"
import { LibraryPage } from "@/pages/LibraryPage"
import { ProfilePage } from "@/pages/ProfilePage"
import { TrackPage } from "@/pages/TrackPage"
import { UploadPage } from "@/pages/UploadPage"
import { SettingsPage } from "@/pages/SettingsPage"
import { PlayerProvider } from "@/components/player/PlayerProvider"

export function App() {
  return (
    <PlayerProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="discover" element={<DiscoverPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="library" element={<LibraryPage />} />
          <Route path="upload" element={<UploadPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="track/:id" element={<TrackPage />} />
          <Route path="@:username" element={<ProfilePage />} />
          <Route path="@:username/tracks" element={<ProfilePage />} />
          <Route path="@:username/likes" element={<ProfilePage />} />
          <Route path="@:username/playlists" element={<ProfilePage />} />
        </Route>
      </Routes>
    </PlayerProvider>
  )
}