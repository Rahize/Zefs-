"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/stores/app-store";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, UserPlus, Users, Hash } from "lucide-react";

export function ExploreView() {
  const { users, communities, chats, user } = useAppStore();
  const [search, setSearch] = useState("");

  const otherUsers = users.filter(
    (u) =>
      u.id !== user?.id &&
      (u.displayName.toLowerCase().includes(search.toLowerCase()) ||
        u.username.toLowerCase().includes(search.toLowerCase()))
  );

  const publicBars = chats.filter(
    (c) =>
      (c.type === "bar" || c.type === "general-bar") &&
      c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border bg-card space-y-3">
        <h2 className="text-lg font-bold">Explore</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search people, bars, communities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* People */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
            <UserPlus className="h-3 w-3" /> People
          </h3>
          {otherUsers.map((u, i) => (
            <motion.div
              key={u.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
            >
              <Avatar name={u.displayName} size="md" status={u.status} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{u.displayName}</p>
                <p className="text-xs text-muted-foreground">@{u.username}</p>
              </div>
              <Button size="sm" variant="outline">
                <UserPlus className="h-3 w-3 mr-1" />
                Add
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Public Bars */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
            <Hash className="h-3 w-3" /> Public Bars
          </h3>
          {publicBars.map((bar, i) => (
            <motion.div
              key={bar.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
            >
              <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Hash className="h-5 w-5 text-accent" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{bar.name}</p>
                <p className="text-xs text-muted-foreground">{bar.members.length} members</p>
              </div>
              <Button size="sm">Join</Button>
            </motion.div>
          ))}
        </div>

        {/* Communities */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
            <Users className="h-3 w-3" /> Communities
          </h3>
          {communities
            .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
            .map((comm, i) => (
              <motion.div
                key={comm.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
              >
                <Avatar name={comm.name} size="md" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{comm.name}</p>
                  <p className="text-xs text-muted-foreground">{comm.members.length} members</p>
                </div>
                <Button size="sm" variant="outline">
                  View
                </Button>
              </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
}
