# 📺 YouTube Clone

A full-featured, production-ready YouTube clone built with **React + Vite + Tailwind CSS + Redux Toolkit**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open http://localhost:3000
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Sidebar, Layout wrapper
│   ├── ui/              # CategoryChips, NotifPanel, ProfileMenu
│   ├── video/           # VideoCard, VideoGrid, RecommendedVideo, CommentsSection
│   └── common/          # Avatar, Thumbnail, Skeletons, Toggle
├── pages/               # All 13 pages
├── store/               # Redux store + slices (auth, ui, userData)
├── services/            # API layer (mock → real YouTube API)
├── data/                # Mock data
├── hooks/               # useTheme, useInView, useDebounce, useOutsideClick
└── utils/               # helpers (fmtCount, avatarColor, genId…)
```

## ✨ Features

| Feature | Status |
|---|---|
| Responsive Navbar | ✅ |
| Collapsible Sidebar | ✅ |
| Home + Infinite Scroll | ✅ |
| Video Player Page | ✅ |
| Shorts Section | ✅ |
| Search Results | ✅ |
| Channel Pages | ✅ |
| Like / Dislike System | ✅ |
| Subscribe Button | ✅ |
| Comments System | ✅ |
| Upload Video | ✅ |
| Auth (Login/Register) | ✅ |
| Trending Videos | ✅ |
| Recommended Videos | ✅ |
| Watch History | ✅ |
| Dark / Light Mode | ✅ |
| Mobile Responsive | ✅ |
| Skeleton Loading | ✅ |
| Notifications UI | ✅ |
| Playlist Creation | ✅ |
| Lazy-loaded Pages | ✅ |

## 🔌 Connecting a Real Backend

### YouTube Data API v3
1. Copy `.env.example` → `.env`
2. Add your key: `VITE_YT_API_KEY=...`
3. In `src/services/api.js`, uncomment the `ytApi.get(...)` calls and remove the mock `await wait()` stubs.

### Firebase Auth + Firestore
1. Add Firebase credentials to `.env`
2. Create `src/services/firebase.js` with your config
3. Replace `apiLogin` / `apiRegister` / `apiLogout` in `api.js` with real Firebase Auth calls
4. Replace mock video arrays with Firestore queries

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **React Router DOM 6** (nested routes, lazy loading)
- **Tailwind CSS 3** (dark mode, custom tokens)
- **Redux Toolkit** (auth, ui, userData slices)
- **react-hot-toast** (notifications)
- **react-icons** (Feather icons)
- **Axios** (HTTP client, wired up for YouTube API)

## 📱 Responsive Breakpoints

| Breakpoint | Sidebar | Grid columns |
|---|---|---|
| Mobile < 768px | Hidden (overlay) | 1 |
| Tablet 768–1024px | Full (240px) | 2 |
| Desktop 1024–1280px | Full | 3 |
| Wide > 1280px | Full | 4 |

## 📜 License

MIT — free to use and modify.
