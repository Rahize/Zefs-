export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar: string;
  coverPhoto: string;
  bio: string;
  status: "online" | "offline" | "away" | "busy";
  statusText: string;
  level: number;
  xp: number;
  badges: Badge[];
  friends: string[];
  createdAt: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earnedAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  type: "text" | "image" | "video" | "voice" | "system";
  reactions: Reaction[];
  replyTo?: string;
  ephemeral: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface Reaction {
  emoji: string;
  userId: string;
  userName: string;
}

export interface Chat {
  id: string;
  type: "private" | "group" | "bar" | "general-bar";
  name: string;
  avatar: string;
  description: string;
  members: string[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: string;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  avatar: string;
  coverPhoto: string;
  ownerId: string;
  members: string[];
  bars: Bar[];
  createdAt: string;
}

export interface Bar {
  id: string;
  communityId: string;
  name: string;
  type: "text" | "voice" | "game";
  description: string;
  members: string[];
}

export interface Story {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  mediaUrl?: string;
  mediaType?: "image" | "video" | "text";
  backgroundColor?: string;
  views: string[];
  createdAt: string;
  expiresAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  mediaUrl?: string;
  likes: string[];
  comments: Comment[];
  createdAt: string;
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
}

export interface WatchParty {
  id: string;
  chatId: string;
  videoUrl: string;
  hostId: string;
  participants: string[];
  isPlaying: boolean;
  currentTime: number;
  createdAt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

export interface Notification {
  id: string;
  type: "message" | "friend_request" | "mention" | "badge" | "community";
  title: string;
  body: string;
  read: boolean;
  fromUserId?: string;
  linkTo?: string;
  createdAt: string;
}
