"use client";

import { useAppStore } from "@/stores/app-store";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  User,
  Moon,
  Sun,
  Shield,
  Bell,
  LogOut,
  Smartphone,
  Palette,
  Lock,
} from "lucide-react";

export function SettingsView() {
  const { user, theme, toggleTheme, logout } = useAppStore();

  const settingsGroups = [
    {
      title: "Appearance",
      items: [
        {
          icon: theme === "dark" ? Moon : Sun,
          label: "Theme",
          description: theme === "dark" ? "Dark mode" : "Light mode",
          action: toggleTheme,
        },
        {
          icon: Palette,
          label: "Accent Color",
          description: "Blue Electric",
          action: () => {},
        },
      ],
    },
    {
      title: "Privacy & Security",
      items: [
        {
          icon: Shield,
          label: "Privacy",
          description: "Who can see your profile",
          action: () => {},
        },
        {
          icon: Lock,
          label: "2FA Authentication",
          description: "Simulated two-factor auth",
          action: () => {},
        },
        {
          icon: Smartphone,
          label: "Active Sessions",
          description: "Manage connected devices",
          action: () => {},
        },
      ],
    },
    {
      title: "Notifications",
      items: [
        {
          icon: Bell,
          label: "Push Notifications",
          description: "Manage notification preferences",
          action: () => {},
        },
      ],
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border bg-card">
        <h2 className="text-lg font-bold">Settings</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Profile card */}
        {user && (
          <div className="bg-card border border-border rounded-2xl p-4">
            <div className="flex items-center gap-4">
              <Avatar name={user.displayName} size="lg" status={user.status} />
              <div className="flex-1">
                <h3 className="font-semibold">{user.displayName}</h3>
                <p className="text-sm text-muted-foreground">@{user.username}</p>
                <p className="text-xs text-muted-foreground mt-1">{user.bio}</p>
              </div>
              <Button variant="outline" size="sm">
                <User className="h-3 w-3 mr-1" />
                Edit
              </Button>
            </div>
          </div>
        )}

        {/* Settings groups */}
        {settingsGroups.map((group) => (
          <div key={group.title} className="space-y-2">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2">
              {group.title}
            </h3>
            <div className="bg-card border border-border rounded-2xl divide-y divide-border overflow-hidden">
              {group.items.map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="w-full flex items-center gap-3 p-4 hover:bg-foreground/5 transition-colors cursor-pointer text-left"
                >
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <Button variant="destructive" className="w-full" onClick={logout}>
          <LogOut className="h-4 w-4 mr-2" />
          Log out
        </Button>
      </div>
    </div>
  );
}
