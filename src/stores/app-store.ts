import { create } from "zustand";
import type { User, Chat, Message, Community, Story, Post, Notification } from "@/types";
import { currentUser, mockChats, mockMessages, mockCommunities, mockStories, mockPosts, mockNotifications, mockUsers } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  theme: "light" | "dark";
  activeView: string;
  chats: Chat[];
  messages: Record<string, Message[]>;
  communities: Community[];
  stories: Story[];
  posts: Post[];
  notifications: Notification[];
  users: User[];
  activeChatId: string | null;
  searchQuery: string;

  login: (email: string, password: string) => void;
  logout: () => void;
  toggleTheme: () => void;
  setActiveView: (view: string) => void;
  setActiveChatId: (chatId: string | null) => void;
  sendMessage: (chatId: string, content: string) => void;
  addReaction: (chatId: string, messageId: string, emoji: string) => void;
  createPost: (content: string) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  markNotificationRead: (id: string) => void;
  setSearchQuery: (query: string) => void;
  joinCommunity: (communityId: string) => void;
  createStory: (content: string, backgroundColor: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  theme: "dark",
  activeView: "chat",
  chats: mockChats,
  messages: { "chat-1": mockMessages, "chat-2": mockMessages.slice(0, 3) },
  communities: mockCommunities,
  stories: mockStories,
  posts: mockPosts,
  notifications: mockNotifications,
  users: mockUsers,
  activeChatId: null,
  searchQuery: "",

  login: () => {
    set({ user: currentUser, isAuthenticated: true });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  toggleTheme: () => {
    const newTheme = get().theme === "dark" ? "light" : "dark";
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", newTheme === "dark");
    }
    set({ theme: newTheme });
  },

  setActiveView: (view) => set({ activeView: view }),
  setActiveChatId: (chatId) => set({ activeChatId: chatId }),

  sendMessage: (chatId, content) => {
    const user = get().user;
    if (!user) return;
    const newMessage: Message = {
      id: generateId(),
      senderId: user.id,
      senderName: user.displayName,
      senderAvatar: user.avatar,
      content,
      type: "text",
      reactions: [],
      ephemeral: false,
      createdAt: new Date().toISOString(),
    };
    const messages = get().messages;
    const chatMessages = messages[chatId] || [];
    set({
      messages: { ...messages, [chatId]: [...chatMessages, newMessage] },
      chats: get().chats.map((c) =>
        c.id === chatId ? { ...c, lastMessage: newMessage } : c
      ),
    });
  },

  addReaction: (chatId, messageId, emoji) => {
    const user = get().user;
    if (!user) return;
    const messages = get().messages;
    const chatMessages = messages[chatId] || [];
    set({
      messages: {
        ...messages,
        [chatId]: chatMessages.map((m) =>
          m.id === messageId
            ? { ...m, reactions: [...m.reactions, { emoji, userId: user.id, userName: user.displayName }] }
            : m
        ),
      },
    });
  },

  createPost: (content) => {
    const user = get().user;
    if (!user) return;
    const newPost: Post = {
      id: generateId(),
      authorId: user.id,
      authorName: user.displayName,
      authorAvatar: user.avatar,
      content,
      likes: [],
      comments: [],
      createdAt: new Date().toISOString(),
    };
    set({ posts: [newPost, ...get().posts] });
  },

  likePost: (postId) => {
    const user = get().user;
    if (!user) return;
    set({
      posts: get().posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              likes: p.likes.includes(user.id)
                ? p.likes.filter((id) => id !== user.id)
                : [...p.likes, user.id],
            }
          : p
      ),
    });
  },

  addComment: (postId, content) => {
    const user = get().user;
    if (!user) return;
    const newComment = {
      id: generateId(),
      authorId: user.id,
      authorName: user.displayName,
      authorAvatar: user.avatar,
      content,
      createdAt: new Date().toISOString(),
    };
    set({
      posts: get().posts.map((p) =>
        p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p
      ),
    });
  },

  markNotificationRead: (id) => {
    set({
      notifications: get().notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    });
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  joinCommunity: (communityId) => {
    const user = get().user;
    if (!user) return;
    set({
      communities: get().communities.map((c) =>
        c.id === communityId
          ? { ...c, members: [...c.members, user.id] }
          : c
      ),
    });
  },

  createStory: (content, backgroundColor) => {
    const user = get().user;
    if (!user) return;
    const now = new Date();
    const expires = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const newStory: Story = {
      id: generateId(),
      userId: user.id,
      userName: user.displayName,
      userAvatar: user.avatar,
      content,
      mediaType: "text",
      backgroundColor,
      views: [],
      createdAt: now.toISOString(),
      expiresAt: expires.toISOString(),
    };
    set({ stories: [newStory, ...get().stories] });
  },
}));
