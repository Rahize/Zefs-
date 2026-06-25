"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app-store";
import {
  Phone,
  Video,
  PhoneOff,
  Mic,
  MicOff,
  VideoOff,
  Monitor,
} from "lucide-react";

export function CallsView() {
  const { users, user } = useAppStore();
  const [activeCall, setActiveCall] = useState<string | null>(null);
  const [callType, setCallType] = useState<"audio" | "video">("audio");
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  const callingUser = users.find((u) => u.id === activeCall);
  const contacts = users.filter((u) => u.id !== user?.id);

  if (activeCall && callingUser) {
    return (
      <div className="flex flex-col h-full items-center justify-center bg-gradient-to-b from-background to-primary/5 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Avatar name={callingUser.displayName} size="xl" className="mx-auto" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-bold">{callingUser.displayName}</h2>
            <p className="text-muted-foreground animate-pulse">
              {callType === "video" ? "Video call" : "Voice call"} in progress...
            </p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <Button
              variant={isMuted ? "destructive" : "outline"}
              size="icon"
              className="h-14 w-14 rounded-full"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </Button>

            {callType === "video" && (
              <Button
                variant={isVideoOff ? "destructive" : "outline"}
                size="icon"
                className="h-14 w-14 rounded-full"
                onClick={() => setIsVideoOff(!isVideoOff)}
              >
                {isVideoOff ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}
              </Button>
            )}

            <Button
              variant="outline"
              size="icon"
              className="h-14 w-14 rounded-full"
            >
              <Monitor className="h-5 w-5" />
            </Button>

            <Button
              variant="destructive"
              size="icon"
              className="h-14 w-14 rounded-full"
              onClick={() => setActiveCall(null)}
            >
              <PhoneOff className="h-5 w-5" />
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            WebRTC simulation — peer-to-peer connection demo
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border bg-card">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Phone className="h-5 w-5 text-mint" />
          Calls
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {contacts.map((contact, i) => (
          <motion.div
            key={contact.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
          >
            <Avatar name={contact.displayName} size="md" status={contact.status} />
            <div className="flex-1">
              <p className="text-sm font-medium">{contact.displayName}</p>
              <p className="text-xs text-muted-foreground">{contact.statusText || contact.status}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-mint hover:text-mint hover:bg-mint/10"
                onClick={() => {
                  setCallType("audio");
                  setActiveCall(contact.id);
                }}
              >
                <Phone className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-primary hover:text-primary hover:bg-primary/10"
                onClick={() => {
                  setCallType("video");
                  setActiveCall(contact.id);
                }}
              >
                <Video className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
