"use client";

import { useAppStore } from "@/stores/app-store";
import { AnimatedLogo } from "./animated-logo";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  MessageCircle,
  Users,
  Globe,
  Gamepad2,
  Film,
  Bell,
  Settings,
  Moon,
  Sun,
  LogOut,
  Newspaper,
  Phone,
} from "lucide-react";

const navItems = [
  { id: "chat", icon: MessageCircle, label: "Chats" },
  { id: "social", icon: Newspaper, label: "Feed" },
  { id: "communities", icon: Users, label: "Communities" },
  { id: "watch-party", icon: Film, label: "Watch Party" },
  { id: "gamification", icon: Gamepad2, label: "Games" },
  { id: "calls", icon: Phone, label: "Calls" },
  { id: "explore", icon: Globe, label: "Explore" },
];

export function Sidebar() {
  const { user, activeView, setActiveView, theme, toggleTheme, notifications, logout } = useAppStore();
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  return (
    <aside className="hidden md:flex flex-col w-72 h-full border-r border-border bg-card">
      <div className="p-4 border-b border-border">
        <AnimatedLogo size="sm" />
        <p className="text-xs text-muted-foreground mt-1">Discute, joue, regarde et connecte-toi</p>
      </div>

      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer",
              activeView === item.id
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-2 border-t border-border space-y-1">
        <button
          onClick={() => setActiveView("notifications")}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-foreground/5 hover:text-foreground transition-all cursor-pointer"
        >
          <div className="relative">
            <Bell className="h-5 w-5" />
            {unreadNotifs > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] text-white flex items-center justify-center">
                {unreadNotifs}
              </span>
            )}
          </div>
          <span>Notifications</span>
        </button>

        <button
          onClick={() => setActiveView("settings")}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-foreground/5 hover:text-foreground transition-all cursor-pointer"
        >
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </button>

        <div className="flex items-center gap-2 px-3 py-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="h-8 w-8">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={logout} className="h-8 w-8 text-destructive">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {user && (
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3">
            <Avatar name={user.displayName} status={user.status} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.displayName}</p>
              <p className="text-xs text-muted-foreground truncate">Level {user.level}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

export function MobileBottomBar() {
  const { activeView, setActiveView, notifications } = useAppStore();
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const mobileItems = [
    { id: "chat", icon: MessageCircle, label: "Chats" },
    { id: "social", icon: Newspaper, label: "Feed" },
    { id: "communities", icon: Users, label: "Comms" },
    { id: "gamification", icon: Gamepad2, label: "Games" },
    { id: "notifications", icon: Bell, label: "Notifs", badge: unreadNotifs },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border">
      <div className="flex items-center justify-around py-2">
        {mobileItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={cn(
              "flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all cursor-pointer",
              activeView === item.id ? "text-primary" : "text-muted-foreground"
            )}
          >
            <div className="relative">
              <item.icon className="h-5 w-5" />
              {item.badge && item.badge > 0 && (
                <span className="absolute -top-1 -right-2 h-4 w-4 rounded-full bg-destructive text-[10px] text-white flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
