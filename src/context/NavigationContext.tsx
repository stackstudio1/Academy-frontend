import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface NavigationContextType {
  path: string;
  navigate: (to: string) => void;
  openTrainingModal: (type?: 'corporate' | 'college' | 'programme', contextSlug?: string) => void;
  activeModal: { type: 'corporate' | 'college' | 'programme' | 'workshop'; contextSlug?: string } | null;
  closeModal: () => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

function getCurrentRoute(): string {
  const pathname = window.location.pathname;
  const stripped =
    BASE_PATH && (pathname === BASE_PATH || pathname.startsWith(`${BASE_PATH}/`))
      ? pathname.slice(BASE_PATH.length) || '/'
      : pathname || '/';
  return stripped + window.location.search;
}

function toFullUrl(to: string): string {
  if (!BASE_PATH) return to;
  return `${BASE_PATH}${to.startsWith('/') ? to : `/${to}`}`;
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(() => getCurrentRoute());
  const [activeModal, setActiveModal] = useState<{
    type: 'corporate' | 'college' | 'programme' | 'workshop';
    contextSlug?: string;
  } | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPath(getCurrentRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string) => {
    if (to === path) return;
    window.history.pushState({}, '', toFullUrl(to));
    setPath(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTrainingModal = (type: 'corporate' | 'college' | 'programme' = 'corporate', contextSlug?: string) => {
    setActiveModal({ type, contextSlug });
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <NavigationContext.Provider value={{ path, navigate, openTrainingModal, activeModal, closeModal }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
