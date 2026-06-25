"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/stores/app-store";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatRelativeTime } from "@/lib/utils";
import {
  Heart,
  MessageCircle,
  Share2,
  Send,
  ImageIcon,
  Smile,
} from "lucide-react";

export function SocialFeed() {
  const { posts, user, createPost, likePost, addComment } = useAppStore();
  const [newPost, setNewPost] = useState("");
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [expandedComments, setExpandedComments] = useState<string[]>([]);

  const handleCreatePost = () => {
    if (!newPost.trim()) return;
    createPost(newPost.trim());
    setNewPost("");
  };

  const handleComment = (postId: string) => {
    const content = commentInputs[postId];
    if (!content?.trim()) return;
    addComment(postId, content.trim());
    setCommentInputs({ ...commentInputs, [postId]: "" });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border bg-card">
        <h2 className="text-lg font-bold">Feed</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Create post */}
        <div className="p-4 border-b border-border bg-card">
          <div className="flex items-start gap-3">
            {user && <Avatar name={user.displayName} size="sm" />}
            <div className="flex-1 space-y-2">
              <Input
                placeholder="What's happening?"
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreatePost()}
              />
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <button className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                    <ImageIcon className="h-4 w-4" />
                  </button>
                  <button className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                    <Smile className="h-4 w-4" />
                  </button>
                </div>
                <Button size="sm" onClick={handleCreatePost} disabled={!newPost.trim()}>
                  Post
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Posts */}
        <div className="divide-y divide-border">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-4 space-y-3"
            >
              <div className="flex items-center gap-3">
                <Avatar name={post.authorName} size="sm" />
                <div>
                  <p className="text-sm font-semibold">{post.authorName}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatRelativeTime(new Date(post.createdAt))}
                  </p>
                </div>
              </div>

              <p className="text-sm">{post.content}</p>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => likePost(post.id)}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                >
                  <Heart
                    className={`h-4 w-4 ${post.likes.includes(user?.id || "") ? "fill-destructive text-destructive" : ""}`}
                  />
                  <span>{post.likes.length}</span>
                </button>
                <button
                  onClick={() =>
                    setExpandedComments(
                      expandedComments.includes(post.id)
                        ? expandedComments.filter((id) => id !== post.id)
                        : [...expandedComments, post.id]
                    )
                  }
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{post.comments.length}</span>
                </button>
                <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>

              {expandedComments.includes(post.id) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-3 pt-2"
                >
                  {post.comments.map((comment) => (
                    <div key={comment.id} className="flex items-start gap-2 pl-2">
                      <Avatar name={comment.authorName} size="sm" />
                      <div className="flex-1 bg-card rounded-xl p-2 border border-border">
                        <p className="text-xs font-medium">{comment.authorName}</p>
                        <p className="text-sm text-muted-foreground">{comment.content}</p>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 pl-2">
                    <Input
                      placeholder="Write a comment..."
                      value={commentInputs[post.id] || ""}
                      onChange={(e) =>
                        setCommentInputs({ ...commentInputs, [post.id]: e.target.value })
                      }
                      onKeyDown={(e) => e.key === "Enter" && handleComment(post.id)}
                      className="flex-1 h-8 text-sm"
                    />
                    <Button
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleComment(post.id)}
                    >
                      <Send className="h-3 w-3" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
