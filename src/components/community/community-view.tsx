"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/stores/app-store";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Hash,
  Volume2,
  Gamepad2,
  Users,
  Plus,
  Search,
  ChevronRight,
} from "lucide-react";

export function CommunityView() {
  const { communities, user, joinCommunity } = useAppStore();
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filteredCommunities = communities.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase())
  );

  const activeCommunity = communities.find((c) => c.id === selectedCommunity);

  const getBarIcon = (type: string) => {
    switch (type) {
      case "voice":
        return Volume2;
      case "game":
        return Gamepad2;
      default:
        return Hash;
    }
  };

  if (activeCommunity) {
    return (
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedCommunity(null)}
              className="text-muted-foreground hover:text-foreground cursor-pointer"
            >
              ←
            </button>
            <Avatar name={activeCommunity.name} size="md" />
            <div>
              <h2 className="text-lg font-bold">{activeCommunity.name}</h2>
              <p className="text-xs text-muted-foreground">
                {activeCommunity.members.length} members
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">
            Bars
          </h3>
          {activeCommunity.bars.map((bar) => {
            const BarIcon = getBarIcon(bar.type);
            return (
              <motion.button
                key={bar.id}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-foreground/5 transition-colors cursor-pointer text-left"
              >
                <BarIcon className={cn(
                  "h-4 w-4",
                  bar.type === "voice" ? "text-mint" : bar.type === "game" ? "text-accent" : "text-muted-foreground"
                )} />
                <div className="flex-1">
                  <span className="text-sm font-medium">{bar.name}</span>
                  <p className="text-xs text-muted-foreground">{bar.description}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Communities</h2>
          <button className="h-8 w-8 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-pointer">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search communities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 space-y-3">
        {filteredCommunities.map((community, i) => {
          const isMember = community.members.includes(user?.id || "");
          return (
            <motion.div
              key={community.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-2xl p-4 space-y-3"
            >
              <div className="flex items-center gap-3">
                <Avatar name={community.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold truncate">{community.name}</h3>
                  <p className="text-xs text-muted-foreground truncate">{community.description}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="h-3 w-3" />
                  <span>{community.members.length} members</span>
                  <span className="mx-1">•</span>
                  <span>{community.bars.length} bars</span>
                </div>
                {isMember ? (
                  <Button size="sm" variant="outline" onClick={() => setSelectedCommunity(community.id)}>
                    Open
                  </Button>
                ) : (
                  <Button size="sm" onClick={() => joinCommunity(community.id)}>
                    Join
                  </Button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
