import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface NavigationContextType {
  path: string;
  navigate: (to: string) => void;
  openTrainingModal: (type?: 'corporate' | 'college' | 'programme', contextSlug?: string) => void;
  activeModal: { type: 'corporate' | 'college' | 'programme' | 'workshop'; contextSlug?: string } | null;
  closeModal: () => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(() => window.location.pathname + window.location.search);
  const [activeModal, setActiveModal] = useState<{
    type: 'corporate' | 'college' | 'programme' | 'workshop';
    contextSlug?: string;
  } | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname + window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string) => {
    if (to === path) return;
    window.history.pushState({}, '', to);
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
