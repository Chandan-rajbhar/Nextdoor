import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_POSTS,
  INITIAL_ALERTS,
  INITIAL_QUESTIONS,
  INITIAL_LISTINGS,
  INITIAL_GROUPS,
  INITIAL_EVENTS,
  INITIAL_BUSINESSES,
  INITIAL_CONVERSATIONS,
  INITIAL_NOTIFICATIONS,
  NEIGHBORHOODS,
} from '../data/mockData';

const AppContext = createContext(null);

const STORAGE_KEY = 'nextdoor_demo_state_v1';

const DEFAULT_USER = {
  id: 'u-me',
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  phone: '(503) 555-0124',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
  neighborhood: 'Maplewood Heights',
  address: '1422 Maplewood Ave',
  city: 'Portland',
  state: 'OR',
  zip: '97205',
  verificationStatus: 'Pending verification (Demo mode)',
  memberSince: 'March 2024',
  bio: 'Happy to help neighbors with gardening tips and tool borrows.',
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

const RESOURCE_KEYS = [
  'feed',
  'alerts',
  'explore',
  'messages',
  'profile',
  'news',
  'ask',
  'marketplace',
  'groups',
  'events',
  'businesses',
  'notifications',
];

function createInitialResourceStates(saved) {
  const hasSaved = Boolean(saved);
  return RESOURCE_KEYS.reduce((acc, key) => {
    acc[key] = {
      status: hasSaved ? 'success' : 'idle',
      error: null,
    };
    return acc;
  }, {});
}

export function AppProvider({ children }) {
  const saved = loadInitialState();

  const [user, setUser] = useState(saved?.user ?? null);
  const [isAuthenticated, setIsAuthenticated] = useState(saved?.isAuthenticated ?? false);
  const [needsOnboarding, setNeedsOnboarding] = useState(saved?.needsOnboarding ?? false);
  const [resourceStates, setResourceStates] = useState(() => createInitialResourceStates(saved));

  const [posts, setPosts] = useState(saved?.posts ?? INITIAL_POSTS);
  const [alerts, setAlerts] = useState(saved?.alerts ?? INITIAL_ALERTS);
  const [questions, setQuestions] = useState(saved?.questions ?? INITIAL_QUESTIONS);
  const [listings, setListings] = useState(saved?.listings ?? INITIAL_LISTINGS);
  const [groups, setGroups] = useState(saved?.groups ?? INITIAL_GROUPS);
  const [events, setEvents] = useState(saved?.events ?? INITIAL_EVENTS);
  const [businesses, setBusinesses] = useState(saved?.businesses ?? INITIAL_BUSINESSES);
  const [conversations, setConversations] = useState(saved?.conversations ?? INITIAL_CONVERSATIONS);
  const [notifications, setNotifications] = useState(saved?.notifications ?? INITIAL_NOTIFICATIONS);

  const [preferences, setPreferences] = useState(
    saved?.preferences ?? {
      pushAlerts: true,
      emailDigest: true,
      messageNotifications: true,
      showNeighborhoodOnly: true,
      profileVisibility: 'Neighbors only',
    }
  );

  const [toast, setToast] = useState(null);
  const [fullscreenVideo, setFullscreenVideo] = useState(null);

  const loadResource = useCallback((key, { force = false } = {}) => {
    setResourceStates((prev) => {
      const current = prev[key];
      if (!force && current && (current.status === 'loading' || current.status === 'success')) {
        return prev;
      }
      return {
        ...prev,
        [key]: { status: 'loading', error: null },
      };
    });

    const timer = setTimeout(() => {
      setResourceStates((prev) => ({
        ...prev,
        [key]: { status: 'success', error: null },
      }));
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  const ensureLoaded = useCallback(
    (key) => {
      const current = resourceStates[key];
      if (!current || current.status === 'idle') {
        return loadResource(key);
      }
      return undefined;
    },
    [resourceStates, loadResource]
  );

  const retryResource = useCallback(
    (key) => {
      return loadResource(key, { force: true });
    },
    [loadResource]
  );

  const setResourceError = useCallback((key, message = 'Unable to load data. Please try again.') => {
    setResourceStates((prev) => ({
      ...prev,
      [key]: { status: 'error', error: message },
    }));
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      const payload = {
        user,
        isAuthenticated,
        needsOnboarding,
        posts,
        alerts,
        questions,
        listings,
        groups,
        events,
        businesses,
        conversations,
        notifications,
        preferences,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    user,
    isAuthenticated,
    needsOnboarding,
    posts,
    alerts,
    questions,
    listings,
    groups,
    events,
    businesses,
    conversations,
    notifications,
    preferences,
  ]);

  // Auth actions
  const login = (email, _password, remember = true) => {
    const existingName = email
      .split('@')[0]
      .replace(/[._]/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    const nextUser = {
      ...DEFAULT_USER,
      email,
      name: email === DEFAULT_USER.email ? DEFAULT_USER.name : existingName || 'Neighbor',
      remember,
    };
    setUser(nextUser);
    setIsAuthenticated(true);
    setNeedsOnboarding(false);
    showToast(`Welcome back, ${nextUser.name.split(' ')[0]}!`);
  };

  const loginWithDemoGoogle = () => {
    setUser(DEFAULT_USER);
    setIsAuthenticated(true);
    setNeedsOnboarding(false);
    showToast('Signed in with Google (Demo)');
  };

  const signup = ({ name, email, phone }) => {
    const newUser = {
      ...DEFAULT_USER,
      id: `u-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      neighborhood: '',
      address: '',
      city: '',
      state: '',
      zip: '',
      verificationStatus: 'Unverified — awaiting address setup',
      memberSince: 'December 2026',
    };
    setUser(newUser);
    setIsAuthenticated(true);
    setNeedsOnboarding(true);
  };

  const completeNeighborhoodSetup = ({ address, city, state, zip, neighborhoodName }) => {
    setUser((prev) => ({
      ...(prev || DEFAULT_USER),
      address,
      city,
      state,
      zip,
      neighborhood: neighborhoodName,
      verificationStatus: 'Selected (Demo mode — external verification required)',
    }));
    setNeedsOnboarding(false);
    showToast(`Joined ${neighborhoodName}`);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setNeedsOnboarding(false);
    showToast('You have been logged out.', 'info');
  };

  const updateProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }));
    showToast('Profile updated');
  };

  // Post actions
  const createPost = ({ text, category, audience, location, images = [], video = null }) => {
    const newPost = {
      id: `post-${Date.now()}`,
      authorId: user?.id || 'u-me',
      authorName: user?.name || 'Alex Morgan',
      authorAvatar: user?.avatar || DEFAULT_USER.avatar,
      neighborhood: audience || user?.neighborhood || 'Maplewood Heights',
      createdAt: 'Just now',
      timestamp: Date.now(),
      category,
      feedScope: ['For You', 'Nearby', 'Neighborhood', 'Following'],
      location: location || user?.neighborhood || 'Maplewood Heights',
      text,
      images,
      video,
      likes: 0,
      likedByMe: false,
      savedByMe: false,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    showToast('Post published to neighborhood!');
    return newPost;
  };

  const editPost = (postId, updates) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, ...updates } : p)));
    showToast('Post updated');
  };

  const deletePost = (postId) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    showToast('Post deleted', 'info');
  };

  const toggleLikePost = (postId) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const liked = !p.likedByMe;
        return { ...p, likedByMe: liked, likes: liked ? p.likes + 1 : Math.max(0, p.likes - 1) };
      })
    );
  };

  const toggleSavePost = (postId) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const nextSaved = !p.savedByMe;
        showToast(nextSaved ? 'Post saved' : 'Removed from saved', 'info');
        return { ...p, savedByMe: nextSaved };
      })
    );
  };

  const addPostComment = (postId, text) => {
    if (!text.trim()) return;
    const comment = {
      id: `c-${Date.now()}`,
      authorName: user?.name || 'Alex Morgan',
      authorAvatar: user?.avatar || DEFAULT_USER.avatar,
      text: text.trim(),
      createdAt: 'Just now',
    };
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, comment] } : p))
    );
  };

  // Alert actions
  const toggleAcknowledgeAlert = (alertId) => {
    setAlerts((prev) =>
      prev.map((a) => {
        if (a.id !== alertId) return a;
        const ack = !a.acknowledged;
        return {
          ...a,
          acknowledged: ack,
          acknowledgedCount: ack ? a.acknowledgedCount + 1 : Math.max(0, a.acknowledgedCount - 1),
        };
      })
    );
  };

  const addAlertComment = (alertId, text) => {
    if (!text.trim()) return;
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === alertId
          ? {
              ...a,
              comments: [
                ...a.comments,
                { id: `ac-${Date.now()}`, authorName: user?.name || 'Alex Morgan', text: text.trim(), createdAt: 'Just now' },
              ],
            }
          : a
      )
    );
  };

  // Ask / Recommendations actions
  const addQuestion = (questionText, tags = ['Community']) => {
    const newQ = {
      id: `q-${Date.now()}`,
      question: questionText.trim(),
      authorName: user?.name || 'Alex Morgan',
      neighborhood: user?.neighborhood || 'Maplewood Heights',
      createdAt: 'Just now',
      tags,
      answers: [],
    };
    setQuestions((prev) => [newQ, ...prev]);
    showToast('Question posted to neighbors');
    return newQ;
  };

  const addAnswer = (questionId, text, recommendedBusiness = '') => {
    if (!text.trim()) return;
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              answers: [
                ...q.answers,
                {
                  id: `qa-${Date.now()}`,
                  authorName: user?.name || 'Alex Morgan',
                  text: text.trim(),
                  recommendedBusiness: recommendedBusiness.trim() || undefined,
                  helpfulCount: 1,
                },
              ],
            }
          : q
      )
    );
    showToast('Recommendation added!');
  };

  // Marketplace actions
  const createListing = ({ title, price, isFree, category, description, location, images = [] }) => {
    const newItem = {
      id: `item-${Date.now()}`,
      title: title.trim(),
      price: isFree ? 0 : Number(price) || 0,
      isFree: Boolean(isFree) || Number(price) === 0,
      category,
      description: description.trim(),
      sellerId: user?.id || 'u-me',
      sellerName: user?.name || 'Alex Morgan',
      sellerAvatar: user?.avatar || DEFAULT_USER.avatar,
      neighborhood: user?.neighborhood || 'Maplewood Heights',
      location: location.trim() || user?.neighborhood || 'Maplewood Heights',
      listedAt: 'Just now',
      images:
        images.length > 0
          ? images
          : ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&h=520&fit=crop'],
      savedByMe: false,
    };
    setListings((prev) => [newItem, ...prev]);
    showToast('Listing published!');
    return newItem;
  };

  const editListing = (itemId, updates) => {
    setListings((prev) => prev.map((item) => (item.id === itemId ? { ...item, ...updates } : item)));
    showToast('Listing updated');
  };

  const deleteListing = (itemId) => {
    setListings((prev) => prev.filter((item) => item.id !== itemId));
    showToast('Listing deleted', 'info');
  };

  const toggleSaveListing = (itemId) => {
    setListings((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const nextSaved = !item.savedByMe;
        showToast(nextSaved ? 'Listing saved' : 'Removed from saved', 'info');
        return { ...item, savedByMe: nextSaved };
      })
    );
  };

  // Group actions
  const toggleJoinGroup = (groupId) => {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId) return g;
        const joined = !g.joined;
        showToast(joined ? `Joined ${g.name}` : `Left ${g.name}`, joined ? 'success' : 'info');
        return {
          ...g,
          joined,
          memberCount: joined ? g.memberCount + 1 : Math.max(0, g.memberCount - 1),
        };
      })
    );
  };

  const addGroupPost = (groupId, text) => {
    if (!text.trim()) return;
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              posts: [
                {
                  id: `gp-${Date.now()}`,
                  authorName: user?.name || 'Alex Morgan',
                  text: text.trim(),
                  createdAt: 'Just now',
                },
                ...g.posts,
              ],
            }
          : g
      )
    );
    showToast('Posted to group');
  };

  // Event actions
  const createEvent = ({ title, description, date, time, location, image, category = 'Upcoming' }) => {
    const newEvt = {
      id: `evt-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      date,
      time,
      location: location.trim(),
      organizer: user?.name || 'Alex Morgan',
      organizerId: user?.id || 'u-me',
      category,
      image: image || 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700&h=400&fit=crop',
      status: 'going',
      attendeesCount: 1,
    };
    setEvents((prev) => [newEvt, ...prev]);
    showToast('Event published!');
    return newEvt;
  };

  const editEvent = (eventId, updates) => {
    setEvents((prev) => prev.map((e) => (e.id === eventId ? { ...e, ...updates } : e)));
    showToast('Event updated');
  };

  const deleteEvent = (eventId) => {
    setEvents((prev) => prev.filter((e) => e.id !== eventId));
    showToast('Event deleted', 'info');
  };

  const setEventStatus = (eventId, nextStatus) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id !== eventId) return e;
        const wasAttending = e.status === 'going' || e.status === 'interested';
        const resolved = e.status === nextStatus ? 'none' : nextStatus;
        const nowAttending = resolved === 'going' || resolved === 'interested';
        let count = e.attendeesCount;
        if (!wasAttending && nowAttending) count += 1;
        if (wasAttending && !nowAttending) count = Math.max(0, count - 1);
        return { ...e, status: resolved, attendeesCount: count };
      })
    );
  };

  // Business actions
  const toggleSaveBusiness = (bizId) => {
    setBusinesses((prev) =>
      prev.map((b) => {
        if (b.id !== bizId) return b;
        const saved = !b.savedByMe;
        showToast(saved ? 'Business saved' : 'Removed from saved', 'info');
        return { ...b, savedByMe: saved };
      })
    );
  };

  const recommendBusiness = (bizId) => {
    setBusinesses((prev) =>
      prev.map((b) => (b.id === bizId ? { ...b, recommendations: b.recommendations + 1 } : b))
    );
    showToast('Thanks for recommending this local business!');
  };

  // Messaging actions
  const markConversationRead = (convId) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, unreadCount: 0 } : c))
    );
  };

  const sendMessage = (convId, text, attachmentLabel = null) => {
    if (!text.trim() && !attachmentLabel) return;
    const msg = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text: text.trim() || `Shared photo: ${attachmentLabel}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
    };
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, messages: [...c.messages, msg] } : c))
    );

    // Simulated neighbor reply in demo mode
    setTimeout(() => {
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== convId) return c;
          const reply = {
            id: `m-${Date.now() + 1}`,
            sender: 'them',
            text: 'Thanks for reaching out, neighbor! Sounds good — let me know if you need anything else.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'read',
          };
          return {
            ...c,
            messages: [...c.messages.map((m) => (m.id === msg.id ? { ...m, status: 'read' } : m)), reply],
          };
        })
      );
    }, 900);
  };

  const startConversation = ({ participantId, participantName, participantAvatar, neighborhood, initialMessage }) => {
    const existing = conversations.find((c) => c.participantName === participantName);
    if (existing) {
      if (initialMessage) sendMessage(existing.id, initialMessage);
      return existing.id;
    }
    const newConv = {
      id: `conv-${Date.now()}`,
      participantId: participantId || `u-${Date.now()}`,
      participantName,
      participantAvatar: participantAvatar || DEFAULT_USER.avatar,
      neighborhood: neighborhood || user?.neighborhood || 'Maplewood Heights',
      unreadCount: 0,
      messages: initialMessage
        ? [
            {
              id: `m-${Date.now()}`,
              sender: 'me',
              text: initialMessage,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              status: 'sent',
            },
          ]
        : [],
    };
    setConversations((prev) => [newConv, ...prev]);
    return newConv.id;
  };

  // Notification actions
  const markNotificationRead = (notifId) => {
    setNotifications((prev) => prev.map((n) => (n.id === notifId ? { ...n, read: true } : n)));
  };

  const toggleNotificationRead = (notifId) => {
    setNotifications((prev) => prev.map((n) => (n.id === notifId ? { ...n, read: !n.read } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;
  const unreadMessagesCount = conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        needsOnboarding,
        neighborhoods: NEIGHBORHOODS,
        login,
        loginWithDemoGoogle,
        signup,
        completeNeighborhoodSetup,
        logout,
        updateProfile,
        posts,
        createPost,
        editPost,
        deletePost,
        toggleLikePost,
        toggleSavePost,
        addPostComment,
        alerts,
        toggleAcknowledgeAlert,
        addAlertComment,
        questions,
        addQuestion,
        addAnswer,
        listings,
        createListing,
        editListing,
        deleteListing,
        toggleSaveListing,
        groups,
        toggleJoinGroup,
        addGroupPost,
        events,
        createEvent,
        editEvent,
        deleteEvent,
        setEventStatus,
        businesses,
        toggleSaveBusiness,
        recommendBusiness,
        conversations,
        sendMessage,
        startConversation,
        markConversationRead,
        notifications,
        markNotificationRead,
        toggleNotificationRead,
        markAllNotificationsRead,
        unreadNotificationsCount,
        unreadMessagesCount,
        preferences,
        setPreferences,
        toast,
        showToast,
        fullscreenVideo,
        setFullscreenVideo,
        resourceStates,
        ensureLoaded,
        retryResource,
        setResourceError,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
