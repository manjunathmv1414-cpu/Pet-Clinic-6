import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface BookingPreset {
  serviceSlug?: string;
  doctorRole?: string;
}

interface RouterContextValue {
  path: string;
  navigate: (to: string, preset?: BookingPreset) => void;
  bookingPreset: BookingPreset;
  clearBookingPreset: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(raw: string): string {
  if (!raw) return '/';
  const cleaned = raw.split('?')[0].split('#')[0];
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    return cleaned.slice(0, -1);
  }
  return cleaned || '/';
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [bookingPreset, setBookingPreset] = useState<BookingPreset>({});

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, preset?: BookingPreset) => {
    const target = normalizePath(to);
    if (preset) {
      setBookingPreset(preset);
    }
    if (target !== window.location.pathname) {
      try {
        window.history.pushState({}, '', target);
      } catch {
        // Fallback silently if sandbox restricts history API
      }
    }
    setPath(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearBookingPreset = useCallback(() => {
    setBookingPreset({});
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate, bookingPreset, clearBookingPreset }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

export function usePageSEO(title: string, description: string, jsonLd?: Record<string, unknown>) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          el.setAttribute('property', attr);
        } else {
          el.setAttribute('name', attr);
        }
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', 'description', description);
    setMeta('meta[property="og:title"]', 'og:title', title);
    setMeta('meta[property="og:description"]', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'twitter:description', description);

    const existingDynamicScript = document.getElementById('dynamic-page-jsonld');
    if (existingDynamicScript) {
      existingDynamicScript.remove();
    }

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'dynamic-page-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const script = document.getElementById('dynamic-page-jsonld');
      if (script) script.remove();
    };
  }, [title, description, jsonLd]);
}
