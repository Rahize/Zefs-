---
name: testing-zefschats
description: Test the Zefschats messaging app end-to-end. Use when verifying UI features, auth, chat, communities, watch party, gamification, social feed, or calls.
---

# Testing Zefschats

## Local Setup

```bash
cd /home/ubuntu/repos/zefschats
npm install
npm run dev
# App runs on http://localhost:3000 with mock data — no Supabase needed
```

## Login

- The app starts on a login page with Email/Phone tabs
- Click "Sign up instantly" to bypass credentials and enter with demo user "Alex Thunder" (Level 12)
- No real auth is required for testing

## Navigation

- **Desktop sidebar** (left): Chats, Feed, Communities, Watch Party, Games, Calls, Explore + Notifications/Settings at bottom
- **Mobile bottom bar** (< md breakpoint): shows on small viewports
- Active view is highlighted in sidebar

## Feature Paths

### Chat
- Sidebar → Chats (default view)
- Chat list on left, click a conversation to open ChatView on right
- Send message: type in input at bottom, press Enter or click send button
- Emoji reactions: double-click any message → emoji picker appears → click emoji
- Stories bar is above chat list; click "+" to create, click avatar to view

### Communities
- Sidebar → Communities
- Shows community cards with member/bar counts
- Click "Open" to see bars (text/voice/game types with icons)

### Watch Party
- Sidebar → Watch Party
- Paste any URL → click "Start Watch Party"
- Shows video player simulation + progress bar + live chat + "4 watching"

### Gamification
- Sidebar → Games
- Profile tab: shows user level, XP progress bar, badges
- Quiz tab: multiple choice questions, score increments on correct, stays same on incorrect
- Leaderboard tab: weekly rankings
- Note: quiz transitions between questions in 1.5s — highlight colors (green/red) are brief

### Social Feed
- Sidebar → Feed
- Create post: type in "What's happening?" input → click Post
- New post appears at TOP of feed
- Like toggle: click heart icon (0→1 fills red, click again → 0 unfills)

### Calls
- Sidebar → Calls
- Shows contact list with status indicators + phone/video buttons
- Click phone icon → voice call UI with mute/screen-share/hang-up
- Click video icon → video call UI
- Shows "WebRTC simulation" label

### Theme Toggle
- Sidebar → Settings → click "Theme" row
- Toggles between dark mode (dark bg) and light mode (white bg)
- Label updates to show current mode

## Key Assertions

| Feature | What to verify |
|---------|---------------|
| Login | Phone tab shows tel input with "+33" placeholder and SMS notice |
| Chat | Sent message right-aligned in blue, emoji picker on double-click |
| Stories | Full-screen viewer with colored background and user text |
| Communities | Bar list shows type-specific icons (# text, green voice, orange game) |
| Watch Party | Video URL displayed, progress bar, "4 watching", chat messages |
| Quiz | Score increments only on correct answer |
| Theme | Background switches white↔dark, label updates |
| Feed | New post at top with "now" timestamp, like count toggles |
| Calls | WebRTC simulation label visible in call view |

## Devin Secrets Needed

None — the app runs fully with mock data.

## Build & Lint

```bash
npm run build   # Should exit 0 with no errors
npx eslint .    # Should produce 0 warnings/errors
```
