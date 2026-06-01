import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'

const HomePage          = lazy(() => import('./pages/HomePage'))
const WatchPage         = lazy(() => import('./pages/WatchPage'))
const ShortsPage        = lazy(() => import('./pages/ShortsPage'))
const SearchPage        = lazy(() => import('./pages/SearchPage'))
const ChannelPage       = lazy(() => import('./pages/ChannelPage'))
const AuthPage          = lazy(() => import('./pages/AuthPage'))
const UploadPage        = lazy(() => import('./pages/UploadPage'))
const HistoryPage       = lazy(() => import('./pages/HistoryPage'))
const LikedPage         = lazy(() => import('./pages/LikedPage'))
const TrendingPage      = lazy(() => import('./pages/TrendingPage'))
const PlaylistsPage     = lazy(() => import('./pages/PlaylistsPage'))
const SubscriptionsPage = lazy(() => import('./pages/SubscriptionsPage'))
const SettingsPage      = lazy(() => import('./pages/SettingsPage'))
const NotFoundPage      = lazy(() => import('./pages/NotFoundPage'))

const Loader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="w-10 h-10 border-4 border-gray-200 dark:border-yt-border border-t-yt-red rounded-full animate-spin"/>
  </div>
)

const App = () => (
  <Suspense fallback={<Loader />}>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/"                element={<HomePage />}          />
        <Route path="/watch/:id"       element={<WatchPage />}         />
        <Route path="/shorts"          element={<ShortsPage />}        />
        <Route path="/search"          element={<SearchPage />}        />
        <Route path="/channel/:name"   element={<ChannelPage />}       />
        <Route path="/upload"          element={<UploadPage />}        />
        <Route path="/history"         element={<HistoryPage />}       />
        <Route path="/liked"           element={<LikedPage />}         />
        <Route path="/trending"        element={<TrendingPage />}      />
        <Route path="/playlists"       element={<PlaylistsPage />}     />
        <Route path="/subscriptions"   element={<SubscriptionsPage />} />
        <Route path="/settings"        element={<SettingsPage />}      />
        <Route path="*"                element={<NotFoundPage />}      />
      </Route>
      <Route path="/auth" element={<Suspense fallback={<Loader/>}><AuthPage /></Suspense>} />
    </Routes>
  </Suspense>
)

export default App
