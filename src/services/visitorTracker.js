import {
  collection,
  doc,
  setDoc,
  serverTimestamp,
  getCountFromServer,
  query,
  orderBy,
  limit,
  where,
  getDocs,
  Timestamp,
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured, OWNER_EMAIL } from '../lib/firebase';

const VISITOR_ID_KEY = 'portfolio_visitor_id';
const VISITOR_REGISTERED_KEY = 'portfolio_visitor_registered';
const SESSION_LOGGED_KEY = 'portfolio_visit_logged';
const IGNORE_OWNER_KEY = 'portfolio_ignore_owner';

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function getDeviceType() {
  const ua = navigator.userAgent || '';
  const width = window.innerWidth || 1024;
  if (/tablet|ipad|playbook|silk/i.test(ua) || (width >= 640 && width < 1024 && /mobile|android/i.test(ua))) {
    return 'tablet';
  }
  if (/mobile|iphone|ipod|android|blackberry|mini|windows\sce|palm/i.test(ua) || width < 640) {
    return 'mobile';
  }
  return 'desktop';
}

function getSafeReferrer() {
  const raw = (document.referrer || '').trim();
  if (!raw) return 'direct';
  try {
    const refUrl = new URL(raw);
    if (refUrl.origin === window.location.origin) {
      return 'direct';
    }
    return raw.slice(0, 300);
  } catch {
    return raw.slice(0, 300);
  }
}

export function isOwnerIgnoredInBrowser() {
  try {
    return localStorage.getItem(IGNORE_OWNER_KEY) === '1';
  } catch {
    return false;
  }
}

export function setOwnerIgnoredInBrowser(ignored) {
  try {
    if (ignored) {
      localStorage.setItem(IGNORE_OWNER_KEY, '1');
    } else {
      localStorage.removeItem(IGNORE_OWNER_KEY);
    }
  } catch {
    // Ignore storage errors in restricted browsing modes.
  }
}

export function isAuthorizedOwner(user) {
  if (!user || !user.email) return false;
  return user.email.trim().toLowerCase() === OWNER_EMAIL && user.emailVerified === true;
}

/**
 * Silently records a portfolio visit once per browser session.
 * Never throws or surfaces errors to public visitors.
 */
export async function recordPortfolioVisit() {
  if (!isFirebaseConfigured || !db) return;

  try {
    if (isOwnerIgnoredInBrowser()) return;
    if (auth?.currentUser && isAuthorizedOwner(auth.currentUser)) return;
    if (sessionStorage.getItem(SESSION_LOGGED_KEY) === '1') return;

    sessionStorage.setItem(SESSION_LOGGED_KEY, '1');

    let visitorId = localStorage.getItem(VISITOR_ID_KEY);
    if (!visitorId || visitorId.length < 8 || visitorId.length > 64) {
      visitorId = generateId().slice(0, 64);
      localStorage.setItem(VISITOR_ID_KEY, visitorId);
    }

    const landingPath = (window.location.pathname || '/').slice(0, 200);
    const referrer = getSafeReferrer();
    const deviceType = getDeviceType();
    const screen = `${window.innerWidth}x${window.innerHeight}`.slice(0, 30);

    // Register unique visitor once per browser.
    if (localStorage.getItem(VISITOR_REGISTERED_KEY) !== '1') {
      try {
        await setDoc(doc(db, 'visitors', visitorId), {
          visitorId,
          firstVisit: serverTimestamp(),
          landingPath,
          referrer,
          userAgent: (navigator.userAgent || '').slice(0, 300),
          timezone: (Intl.DateTimeFormat().resolvedOptions().timeZone || '').slice(0, 100),
        });
      } catch {
        // Ignore if this visitorId already exists (updates are disallowed by rules).
      } finally {
        localStorage.setItem(VISITOR_REGISTERED_KEY, '1');
      }
    }

    // Record individual session visit.
    const visitId = generateId().slice(0, 80);
    await setDoc(doc(db, 'visits', visitId), {
      visitorId,
      visitedAt: serverTimestamp(),
      path: landingPath,
      referrer,
      deviceType,
      screen,
    });
  } catch {
    // Fail silently so public portfolio UX is never affected.
  }
}

/**
 * Fetches visitor counts and recent activity. Only succeeds when signed in as the owner.
 */
export async function fetchOwnerAnalytics() {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured.');
  }
  if (!auth?.currentUser || !isAuthorizedOwner(auth.currentUser)) {
    throw new Error('Unauthorized: owner sign-in required.');
  }

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const visitorsCol = collection(db, 'visitors');
  const visitsCol = collection(db, 'visits');

  const [
    uniqueSnap,
    totalSnap,
    todaySnap,
    weekSnap,
    recentSnap,
  ] = await Promise.all([
    getCountFromServer(visitorsCol),
    getCountFromServer(visitsCol),
    getCountFromServer(query(visitsCol, where('visitedAt', '>=', Timestamp.fromDate(startOfToday)))),
    getCountFromServer(query(visitsCol, where('visitedAt', '>=', Timestamp.fromDate(sevenDaysAgo)))),
    getDocs(query(visitsCol, orderBy('visitedAt', 'desc'), limit(25))),
  ]);

  const recentVisits = recentSnap.docs.map((docSnap) => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      visitorId: data.visitorId || '',
      visitedAt: data.visitedAt?.toDate ? data.visitedAt.toDate() : null,
      path: data.path || '/',
      referrer: data.referrer || 'direct',
      deviceType: data.deviceType || 'desktop',
      screen: data.screen || '',
    };
  });

  return {
    uniqueMembers: uniqueSnap.data().count,
    totalVisits: totalSnap.data().count,
    todayVisits: todaySnap.data().count,
    weekVisits: weekSnap.data().count,
    recentVisits,
  };
}
