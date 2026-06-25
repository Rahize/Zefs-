"use client";

import { useAppStore } from "@/stores/app-store";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { cn, formatRelativeTime } from "@/lib/utils";
import { Search, Plus, Hash, Globe } from "lucide-react";
import { motion } from "framer-motion";

export function ChatList() {
  const { chats, activeChatId, setActiveChatId, searchQuery, setSearchQuery } = useAppStore();

  const filteredChats = chats.filter(
    (chat) =>
      chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage?.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "bar":
        return <Hash className="h-3 w-3 text-accent" />;
      case "general-bar":
        return <Globe className="h-3 w-3 text-mint" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Messages</h2>
          <button className="h-8 w-8 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-pointer">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 space-y-0.5">
        {filteredChats.map((chat, index) => (
          <motion.button
            key={chat.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => setActiveChatId(chat.id)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 cursor-pointer text-left",
              activeChatId === chat.id
                ? "bg-primary/10"
                : "hover:bg-foreground/5"
            )}
          >
            <Avatar
              name={chat.name}
              size="md"
              status={chat.type === "private" ? "online" : undefined}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                {getTypeIcon(chat.type)}
                <span className="text-sm font-medium truncate">{chat.name}</span>
              </div>
              <p className="text-xs text-muted-foreground truncate">
                {chat.lastMessage?.content || "No messages yet"}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              {chat.lastMessage && (
                <span className="text-[10px] text-muted-foreground">
                  {formatRelativeTime(new Date(chat.lastMessage.createdAt))}
                </span>
              )}
              {chat.unreadCount > 0 && (
                <span className="h-5 min-w-5 px-1 rounded-full bg-primary text-[10px] text-white flex items-center justify-center font-medium">
                  {chat.unreadCount}
                </span>
              )}
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
