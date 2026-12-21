import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Signup from './pages/Signup';
import NeighborhoodSetup from './pages/NeighborhoodSetup';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import PostComments from './pages/PostComments';
import Alerts from './pages/Alerts';
import Explore from './pages/Explore';
import LocalNews from './pages/LocalNews';
import NewsDetail from './pages/NewsDetail';
import Ask from './pages/Ask';
import Marketplace from './pages/Marketplace';
import Groups from './pages/Groups';
import Events from './pages/Events';
import Businesses from './pages/Businesses';
import Messages from './pages/Messages';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function AppRoutes() {
  const [splashDone, setSplashDone] = useState(false);

  if (!splashDone) {
    return <Splash onComplete={() => setSplashDone(true)} />;
  }

  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            <NeighborhoodSetup />
          </ProtectedRoute>
        }
      />

      <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route path="/create-post" element={<ProtectedRoute><CreatePost /></ProtectedRoute>} />
      <Route path="/post/:postId/comments" element={<ProtectedRoute><PostComments /></ProtectedRoute>} />
      <Route path="/alerts" element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
      <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
      <Route path="/news" element={<ProtectedRoute><LocalNews /></ProtectedRoute>} />
      <Route path="/news/:newsId" element={<ProtectedRoute><NewsDetail /></ProtectedRoute>} />
      <Route path="/ask" element={<ProtectedRoute><Ask /></ProtectedRoute>} />
      <Route path="/marketplace" element={<ProtectedRoute><Marketplace /></ProtectedRoute>} />
      <Route path="/groups" element={<ProtectedRoute><Groups /></ProtectedRoute>} />
      <Route path="/events" element={<ProtectedRoute><Events /></ProtectedRoute>} />
      <Route path="/businesses" element={<ProtectedRoute><Businesses /></ProtectedRoute>} />
      <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
