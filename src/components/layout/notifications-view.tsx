"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/stores/app-store";

import { cn, formatRelativeTime } from "@/lib/utils";
import { Bell, MessageCircle, UserPlus, Trophy, Users } from "lucide-react";

const typeIcons = {
  message: MessageCircle,
  friend_request: UserPlus,
  badge: Trophy,
  mention: Bell,
  community: Users,
};

const typeColors = {
  message: "text-primary",
  friend_request: "text-mint",
  badge: "text-accent",
  mention: "text-secondary",
  community: "text-primary",
};

export function NotificationsView() {
  const { notifications, markNotificationRead } = useAppStore();

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border bg-card">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Bell className="h-5 w-5 text-secondary" />
          Notifications
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p>No notifications yet</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {notifications.map((notif, i) => {
              const Icon = typeIcons[notif.type];
              return (
                <motion.button
                  key={notif.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => markNotificationRead(notif.id)}
                  className={cn(
                    "w-full flex items-start gap-3 p-4 text-left transition-colors cursor-pointer",
                    !notif.read ? "bg-primary/5" : "hover:bg-foreground/5"
                  )}
                >
                  <div className={cn("mt-0.5", typeColors[notif.type])}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{notif.title}</p>
                    <p className="text-xs text-muted-foreground">{notif.body}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      {formatRelativeTime(new Date(notif.createdAt))}
                    </p>
                  </div>
                  {!notif.read && (
                    <span className="h-2 w-2 rounded-full bg-primary shrink-0 mt-2" />
                  )}
                </motion.button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
