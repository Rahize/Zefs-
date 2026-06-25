"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/stores/app-store";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, X } from "lucide-react";

const storyColors = ["#8b5cf6", "#3b82f6", "#f97316", "#34d399", "#ef4444"];

export function StoriesBar() {
  const { stories, createStory } = useAppStore();
  const [showCreate, setShowCreate] = useState(false);
  const [showStory, setShowStory] = useState<string | null>(null);
  const [newStoryText, setNewStoryText] = useState("");
  const [selectedColor, setSelectedColor] = useState(storyColors[0]);

  const activeStory = stories.find((s) => s.id === showStory);

  const handleCreateStory = () => {
    if (!newStoryText.trim()) return;
    createStory(newStoryText.trim(), selectedColor);
    setNewStoryText("");
    setShowCreate(false);
  };

  return (
    <>
      <div className="px-4 py-3 border-b border-border">
        <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-hide">
          <button
            onClick={() => setShowCreate(true)}
            className="flex flex-col items-center gap-1 shrink-0 cursor-pointer"
          >
            <div className="h-14 w-14 rounded-full border-2 border-dashed border-primary/50 flex items-center justify-center">
              <Plus className="h-5 w-5 text-primary" />
            </div>
            <span className="text-[10px] text-muted-foreground">Your story</span>
          </button>

          {stories.map((story) => (
            <button
              key={story.id}
              onClick={() => setShowStory(story.id)}
              className="flex flex-col items-center gap-1 shrink-0 cursor-pointer"
            >
              <div className="p-0.5 rounded-full bg-gradient-to-tr from-primary via-secondary to-accent">
                <div className="bg-background rounded-full p-0.5">
                  <Avatar name={story.userName} size="lg" />
                </div>
              </div>
              <span className="text-[10px] text-muted-foreground truncate w-14 text-center">
                {story.userName.split(" ")[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Create Story Modal */}
      <AnimatePresence>
        {showCreate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
            onClick={() => setShowCreate(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-card rounded-2xl p-6 space-y-4"
            >
              <h3 className="text-lg font-bold">Create Story</h3>
              <Input
                placeholder="What's on your mind?"
                value={newStoryText}
                onChange={(e) => setNewStoryText(e.target.value)}
              />
              <div className="flex gap-2">
                {storyColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`h-8 w-8 rounded-full transition-transform cursor-pointer ${selectedColor === color ? "scale-125 ring-2 ring-white" : ""}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <Button onClick={handleCreateStory} className="w-full">
                Post Story
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* View Story Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: activeStory.backgroundColor || "#000" }}
            onClick={() => setShowStory(null)}
          >
            <button
              onClick={() => setShowStory(null)}
              className="absolute top-4 right-4 text-white cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <Avatar name={activeStory.userName} size="sm" />
              <span className="text-white text-sm font-medium">{activeStory.userName}</span>
            </div>
            <motion.p
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-white text-2xl font-bold text-center max-w-md"
            >
              {activeStory.content}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
