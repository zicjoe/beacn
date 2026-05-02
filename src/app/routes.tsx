import { Navigate, createBrowserRouter } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { AppLayout } from './components/AppLayout';
import { DiscoverPage } from './pages/DiscoverPage';
import { TrendingPage } from './pages/TrendingPage';
import { WatchlistPage } from './pages/WatchlistPage';
import { DashboardPage } from './pages/DashboardPage';
import { SettingsPage } from './pages/SettingsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CreatorProfilePage } from './pages/CreatorProfilePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/app',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="discover" replace />,
      },
      {
        path: 'discover',
        element: <DiscoverPage />,
      },
      {
        path: 'trending',
        element: <TrendingPage />,
      },
      {
        path: 'watchlist',
        element: <WatchlistPage />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
      {
        path: 'project/:id',
        element: <ProjectDetailPage />,
      },
      {
        path: 'creator/:id',
        element: <CreatorProfilePage />,
      },
    ],
  },
]);
