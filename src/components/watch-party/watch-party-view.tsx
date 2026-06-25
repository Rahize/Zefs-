"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Play, Pause, Users, Send, Film, Link } from "lucide-react";

export function WatchPartyView() {
  const [videoUrl, setVideoUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState([
    { id: "1", user: "Maya Rivers", text: "This is so cool! 🎬", time: "10:30" },
    { id: "2", user: "Kai Storm", text: "Best feature ever", time: "10:31" },
    { id: "3", user: "Luna Beats", text: "The sync is perfect!", time: "10:32" },
  ]);

  const startParty = () => {
    if (!videoUrl.trim()) return;
    setIsActive(true);
  };

  const sendChat = () => {
    if (!chatInput.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), user: "You", text: chatInput, time: "now" }]);
    setChatInput("");
  };

  if (!isActive) {
    return (
      <div className="flex flex-col h-full items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md space-y-6 text-center"
        >
          <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto">
            <Film className="h-10 w-10 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Watch Party</h2>
            <p className="text-muted-foreground text-sm mt-1">
              Watch videos together in sync with your friends
            </p>
          </div>
          <div className="space-y-3">
            <div className="relative">
              <Link className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Paste YouTube or video URL..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={startParty} className="w-full" size="lg">
              <Play className="h-4 w-4 mr-2" />
              Start Watch Party
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Everyone in the room sees the same video at the same time
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Video area */}
      <div className="relative bg-black flex-1 min-h-[300px] flex items-center justify-center">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white/70 space-y-2">
            <Film className="h-16 w-16 mx-auto opacity-50" />
            <p className="text-sm">Playing: {videoUrl}</p>
            <p className="text-xs opacity-50">Video player (simulation)</p>
          </div>
        </div>

        {/* Controls overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsPlaying(!isPlaying)}
                className="text-white hover:bg-white/20"
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>
              <div className="h-1 w-48 bg-white/30 rounded-full overflow-hidden">
                <div className="h-full w-1/3 bg-primary rounded-full" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-white text-xs">
              <Users className="h-4 w-4" />
              <span>4 watching</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat */}
      <div className="h-64 flex flex-col border-t border-border bg-card">
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {messages.map((msg) => (
            <div key={msg.id} className="flex items-start gap-2">
              <Avatar name={msg.user} size="sm" />
              <div>
                <span className="text-xs font-medium">{msg.user}</span>
                <p className="text-sm text-muted-foreground">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-3 border-t border-border flex gap-2">
          <Input
            placeholder="Say something..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendChat()}
            className="flex-1"
          />
          <Button onClick={sendChat} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
