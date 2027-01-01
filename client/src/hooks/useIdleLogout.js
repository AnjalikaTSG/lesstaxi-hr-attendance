import { useEffect } from 'react';
import { authService } from '../api/AuthService';

const IDLE_LIMIT = 15 * 60 * 1000; // keep equal to JWT_EXPIRES_IN on the server
const REFRESH_EVERY = 5 * 60 * 1000;
const KEY = 'lastActivity'; // shared by all tabs

export function useIdleLogout(active, logout) {
  useEffect(() => {
    if (!active) return undefined;

    const record = () => localStorage.setItem(KEY, Date.now());
    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    let lastRefresh = Date.now();
    record();
    events.forEach((name) => window.addEventListener(name, record));

    const timer = setInterval(() => {
      const last = Number(localStorage.getItem(KEY));
      if (Date.now() - last >= IDLE_LIMIT) {
        logout();
      } else if (last > lastRefresh && Date.now() - lastRefresh >= REFRESH_EVERY) {
        // The person is active (for example typing), so keep the server session alive
        lastRefresh = Date.now();
        authService.me().catch(() => {});
      }
    }, 15000);

    return () => {
      clearInterval(timer);
      events.forEach((name) => window.removeEventListener(name, record));
    };
  }, [active, logout]);
}
