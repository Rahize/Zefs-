"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/stores/app-store";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Send,
  Smile,
  Paperclip,
  Phone,
  Video,
  MoreVertical,
  ArrowLeft,
  Film,
} from "lucide-react";

const emojiOptions = ["👍", "❤️", "😂", "🔥", "😮", "🎉"];

export function ChatView() {
  const { activeChatId, chats, messages, user, sendMessage, addReaction, setActiveChatId, setActiveView } = useAppStore();
  const [input, setInput] = useState("");
  const [showEmojis, setShowEmojis] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chat = chats.find((c) => c.id === activeChatId);
  const chatMessages = activeChatId ? messages[activeChatId] || [] : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages.length]);

  const handleSend = () => {
    if (!input.trim() || !activeChatId) return;
    sendMessage(activeChatId, input.trim());
    setInput("");
  };

  if (!chat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center space-y-2">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Send className="h-7 w-7 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">Select a conversation</h3>
          <p className="text-sm text-muted-foreground">Choose a chat to start messaging</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-border bg-card">
        <button onClick={() => setActiveChatId(null)} className="md:hidden cursor-pointer">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <Avatar name={chat.name} size="sm" status="online" />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold truncate">{chat.name}</h3>
          <p className="text-xs text-muted-foreground">
            {chat.type === "private" ? "Online" : `${chat.members.length} members`}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setActiveView("calls")}>
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setActiveView("calls")}>
            <Video className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setActiveView("watch-party")}>
            <Film className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {chatMessages.map((msg) => {
            const isOwn = msg.senderId === user?.id;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("flex gap-2", isOwn ? "justify-end" : "justify-start")}
              >
                {!isOwn && <Avatar name={msg.senderName} size="sm" />}
                <div className={cn("max-w-[70%] space-y-1", isOwn ? "items-end" : "items-start")}>
                  {!isOwn && (
                    <span className="text-xs text-muted-foreground font-medium">{msg.senderName}</span>
                  )}
                  <div
                    className={cn(
                      "px-4 py-2 rounded-2xl text-sm relative group",
                      isOwn
                        ? "bg-primary text-white rounded-br-md"
                        : "bg-card border border-border rounded-bl-md"
                    )}
                    onDoubleClick={() => setShowEmojis(showEmojis === msg.id ? null : msg.id)}
                  >
                    <p>{msg.content}</p>
                    {msg.reactions.length > 0 && (
                      <div className="flex gap-0.5 mt-1">
                        {msg.reactions.map((r, i) => (
                          <span key={i} className="text-xs bg-foreground/10 rounded-full px-1.5 py-0.5">
                            {r.emoji}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {showEmojis === msg.id && activeChatId && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex gap-1 p-1 bg-card border border-border rounded-xl shadow-lg"
                    >
                      {emojiOptions.map((emoji) => (
                        <button
                          key={emoji}
                          onClick={() => {
                            addReaction(activeChatId, msg.id, emoji);
                            setShowEmojis(null);
                          }}
                          className="hover:scale-125 transition-transform text-lg cursor-pointer"
                        >
                          {emoji}
                        </button>
                      ))}
                    </motion.div>
                  )}
                  <span className="text-[10px] text-muted-foreground">
                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border bg-card">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0">
            <Paperclip className="h-4 w-4" />
          </Button>
          <Input
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1"
          />
          <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0">
            <Smile className="h-4 w-4" />
          </Button>
          <Button
            onClick={handleSend}
            size="icon"
            className="h-9 w-9 shrink-0"
            disabled={!input.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
