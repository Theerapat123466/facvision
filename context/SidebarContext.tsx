/**
 * SidebarContext - State Management สำหรับ Sidebar
 * 
 * รองรับ:
 * - Phone (< 768px): Drawer mode with push content
 * - Desktop/Tablet (≥ 768px): Static sidebar
 */

'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type SidebarContextType = {
  isMobileMenuOpen: boolean;
  isMobile: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
};

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      // Auto-close เมื่อขยายหน้าจอ
      if (!mobile) {
        setIsMobileMenuOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <SidebarContext.Provider value={{ 
      isMobileMenuOpen,
      isMobile,
      toggleMobileMenu,
      closeMobileMenu
    }}>
      {children}
    </SidebarContext.Provider>
  );
}

/**
 * Hook สำหรับเข้าถึง Sidebar state
 * 
 * @example
 * const { isOpen, toggle, isMobile } = useSidebar();
 * 
 * @throws Error if used outside SidebarProvider
 */
export function useSidebar() {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
}
