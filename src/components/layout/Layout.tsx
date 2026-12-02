"use client"

import { useState } from "react"
import { Link, Outlet, NavLink, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  Home,
  Compass,
  Search,
  Library,
  Heart,
  ListMusic,
  Plus,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Bell,
  Moon,
  Sun,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Discover", href: "/discover", icon: Compass },
  { name: "Search", href: "/search", icon: Search },
  { name: "Library", href: "/library", icon: Library },
]

const libraryItems = [
  { name: "Likes", href: "/library/likes", icon: Heart },
  { name: "Playlists", href: "/library/playlists", icon: ListMusic },
  { name: "History", href: "/library/history", icon: Clock },
  { name: "Downloads", href: "/library/downloads", icon: Download },
]

function Clock({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function Download({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

export function Layout() {
  const navigate = useNavigate()
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  return (
    <div className="min-h-screen bg-muted/30 flex">
      <AnimatePresence mode="wait">
        {isMobileSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ width: isSidebarCollapsed ? "72px" : "256px" }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className={cn(
          "fixed inset-y-0 left-0 z-30 flex h-screen flex-col overflow-hidden border-r border-border bg-card/95 shadow-xl backdrop-blur transition-transform duration-200 lg:sticky lg:top-0 lg:translate-x-0 lg:shadow-none",
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
          {!isSidebarCollapsed && (
            <Link to="/" className="flex items-center gap-2" aria-label="SoundCloud Home">
              <svg className="h-8 w-8 text-soundcloud-green" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="currentColor"/>
                <path d="M8 16c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 8v8l6 4" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-bold text-lg text-foreground">SoundCloud</span>
            </Link>
          )}
          {isSidebarCollapsed && <span className="text-xl font-black text-soundcloud-green" aria-hidden="true">S</span>}

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" role="navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <Tooltip key={item.name} disableHoverableContent>
              <TooltipTrigger asChild>
                <NavLink
                  to={item.href}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    "hover:bg-accent hover:text-accent-foreground",
                    isActive
                      ? "bg-soundcloud-green/10 text-soundcloud-green"
                      : "text-muted-foreground",
                    isSidebarCollapsed && "justify-center px-0"
                  )}
                  title={isSidebarCollapsed ? item.name : undefined}
                  aria-label={item.name}
                  onClick={() => setIsMobileSidebarOpen(false)}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  {!isSidebarCollapsed && <span>{item.name}</span>}
                </NavLink>
              </TooltipTrigger>
              <TooltipContent side="right">{item.name}</TooltipContent>
            </Tooltip>
          ))}

          <Separator className="my-4" />

          {!isSidebarCollapsed && (
            <div className="flex items-center gap-2 px-3 py-2">
              <Button
                variant="soundcloud"
                className="flex-1 justify-center gap-2"
                asChild
              >
                <Link to="/upload">
                  <Plus className="h-4 w-4" />
                  <span>Upload</span>
                </Link>
              </Button>
            </div>
          )}

          <Separator className="my-4" />

          {!isSidebarCollapsed && (
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Library
            </p>
          )}

          {libraryItems.map((item) => (
            <Tooltip key={item.name} disableHoverableContent>
              <TooltipTrigger asChild>
                <NavLink
                  to={item.href}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    "hover:bg-accent hover:text-accent-foreground",
                    isActive
                      ? "bg-soundcloud-green/10 text-soundcloud-green"
                      : "text-muted-foreground",
                    isSidebarCollapsed && "justify-center px-0"
                  )}
                  title={isSidebarCollapsed ? item.name : undefined}
                  aria-label={item.name}
                  onClick={() => setIsMobileSidebarOpen(false)}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  {!isSidebarCollapsed && <span>{item.name}</span>}
                </NavLink>
              </TooltipTrigger>
              <TooltipContent side="right">{item.name}</TooltipContent>
            </Tooltip>
          ))}

          <Separator className="my-4" />

          {!isSidebarCollapsed && (
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Create
            </p>
          )}

          <Tooltip disableHoverableContent>
            <TooltipTrigger asChild>
              <NavLink
                to="/upload"
                className={({ isActive }) => cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  "hover:bg-accent hover:text-accent-foreground",
                  isActive
                    ? "bg-soundcloud-green/10 text-soundcloud-green"
                    : "text-muted-foreground",
                  isSidebarCollapsed && "justify-center px-0"
                )}
                title={isSidebarCollapsed ? "Upload" : undefined}
                aria-label="Upload"
                onClick={() => setIsMobileSidebarOpen(false)}
              >
                <Plus className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                {!isSidebarCollapsed && <span>Upload track</span>}
              </NavLink>
            </TooltipTrigger>
            <TooltipContent side="right">Upload track</TooltipContent>
          </Tooltip>
        </nav>

        <div className="p-3 border-t border-border">
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-3 px-2 py-2">
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" alt="User" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Username</p>
                <p className="text-xs text-muted-foreground truncate">@username</p>
              </div>
            </div>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3",
                  isSidebarCollapsed && "justify-center px-0"
                )}
                aria-label="User menu"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" alt="User" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                {!isSidebarCollapsed && (
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-sm font-medium truncate">Username</p>
                    <p className="text-xs text-muted-foreground truncate">@username</p>
                  </div>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel className="font-medium">Account</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link to="/settings/profile">Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/settings">Settings</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="@username">View Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive" onClick={() => {}}>
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </motion.aside>

      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
        <header className="sticky top-0 z-20 h-16 bg-background/95 backdrop-blur-sm border-b border-border flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="hidden lg:flex"
              aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!isSidebarCollapsed}
            >
              {isSidebarCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            </Button>
          </div>

          <div className="flex-1 max-w-xl mx-4 lg:mx-8">
            <form
              className="relative"
              role="search"
              onSubmit={(event) => {
                event.preventDefault()
                const formData = new FormData(event.currentTarget)
                const query = String(formData.get("q") ?? "").trim()
                navigate(query ? `/search?q=${encodeURIComponent(query)}` : "/search")
              }}
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                name="q"
                placeholder="Search SoundCloud..."
                className="w-full h-10 pl-10 pr-4 rounded-full bg-muted border-none focus:outline-none focus:ring-2 focus:ring-soundcloud-green text-sm placeholder:text-muted-foreground"
                aria-label="Search"
                autoComplete="off"
              />
            </form>
          </div>

          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-soundcloud-green text-[10px] font-medium flex items-center justify-center">
                    3
                  </span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Notifications</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                  onClick={() => {
                    document.documentElement.classList.toggle("dark")
                    setIsDarkMode(!isDarkMode)
                  }}
                >
                  {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>Toggle theme</TooltipContent>
            </Tooltip>

            <Button variant="soundcloud" size="sm" className="hidden sm:flex" asChild>
              <Link to="/upload">
                <Plus className="h-4 w-4 mr-1" />
                Upload
              </Link>
            </Button>

            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Upload" asChild>
              <Link to="/upload"><Plus className="h-5 w-5" /></Link>
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto pb-20 lg:pb-24" role="main">
          <div className="mx-auto max-w-screen-2xl px-4 py-6 lg:px-6 lg:py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

function Separator({ className }: { className?: string }) {
  return <hr className={cn("border-border", className)} />
}