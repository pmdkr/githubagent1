'use client';

import React, { useState, useEffect } from 'react';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  mobileBreakpoint?: number;
  className?: string;
  mobileClassName?: string;
  desktopClassName?: string;
}

export function ResponsiveContainer({
  children,
  mobileBreakpoint = 768,
  className = '',
  mobileClassName = '',
  desktopClassName = ''
}: ResponsiveContainerProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < mobileBreakpoint);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [mobileBreakpoint]);

  const responsiveClass = isMobile ? mobileClassName : desktopClassName;

  return (
    <div className={`${className} ${responsiveClass}`}>
      {children}
    </div>
  );
}

// Touch-optimized button component
interface TouchButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

export function TouchButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = ''
}: TouchButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 touch-manipulation select-none active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[var(--background-color)]';
  
  const variantClasses = {
    primary: 'bg-[var(--accent-blue)] hover:bg-blue-600 text-white shadow-lg hover:shadow-xl',
    secondary: 'border border-[var(--border-color)] hover:border-gray-600 text-[var(--text-primary)] bg-[var(--card-background-color)]',
    ghost: 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-gray-700/30'
  };

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm min-h-[40px] rounded-lg',
    md: 'px-4 py-3 text-base min-h-[48px] rounded-lg',
    lg: 'px-6 py-4 text-lg min-h-[56px] rounded-xl'
  };

  const disabledClasses = 'disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`}
    >
      {children}
    </button>
  );
}

// Mobile-optimized card component
interface MobileCardProps {
  children: React.ReactNode;
  title?: string;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  className?: string;
}

export function MobileCard({
  children,
  title,
  collapsible = false,
  defaultExpanded = true,
  className = ''
}: MobileCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className={`bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] overflow-hidden ${className}`}>
      {title && (
        <div
          className={`p-4 border-b border-[var(--border-color)] ${collapsible ? 'cursor-pointer active:bg-gray-700/30 transition-colors' : ''}`}
          onClick={collapsible ? () => setIsExpanded(!isExpanded) : undefined}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              {title}
            </h3>
            {collapsible && (
              <span className="text-[var(--text-secondary)] text-xl transition-transform duration-200" 
                    style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                ▶
              </span>
            )}
          </div>
        </div>
      )}
      
      {(!collapsible || isExpanded) && (
        <div className="p-4">
          {children}
        </div>
      )}
    </div>
  );
}

// Touch-optimized navigation
interface MobileNavProps {
  items: Array<{
    id: string;
    label: string;
    icon: string;
    active?: boolean;
    onClick: () => void;
  }>;
  className?: string;
}

export function MobileNav({ items, className = '' }: MobileNavProps) {
  return (
    <nav className={`bg-[var(--card-background-color)] border-t border-[var(--border-color)] safe-area-pb ${className}`}>
      <div className="grid grid-cols-3 gap-1 p-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={item.onClick}
            className={`flex flex-col items-center justify-center p-3 rounded-lg transition-all duration-200 touch-manipulation active:scale-95 ${
              item.active
                ? 'bg-[var(--accent-blue)] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-gray-700/30'
            }`}
          >
            <span className="text-xl mb-1">{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

// Swipe gesture hook
export function useSwipeGesture(
  threshold = 50,
  timeout = 300
) {
  const [touchStart, setTouchStart] = useState<{ x: number; y: number; time: number } | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setTouchStart({
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now()
    });
  };

  const onTouchEnd = (e: React.TouchEvent, onSwipe?: (direction: 'left' | 'right' | 'up' | 'down') => void) => {
    if (!touchStart) return;

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    const deltaTime = Date.now() - touchStart.time;

    if (deltaTime > timeout) return;

    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    if (Math.max(absX, absY) < threshold) return;

    if (absX > absY) {
      // Horizontal swipe
      onSwipe?.(deltaX > 0 ? 'right' : 'left');
    } else {
      // Vertical swipe
      onSwipe?.(deltaY > 0 ? 'down' : 'up');
    }

    setTouchStart(null);
  };

  return { onTouchStart, onTouchEnd };
}