// WCAG 2.1 AA Accessibility Utilities

export class AccessibilityManager {
  private static instance: AccessibilityManager;
  private announcer: HTMLElement | null = null;
  private focusHistory: HTMLElement[] = [];

  public static getInstance(): AccessibilityManager {
    if (!AccessibilityManager.instance) {
      AccessibilityManager.instance = new AccessibilityManager();
    }
    return AccessibilityManager.instance;
  }

  constructor() {
    if (typeof window !== 'undefined') {
      this.initializeAnnouncer();
      this.setupKeyboardNavigation();
      this.setupFocusManagement();
    }
  }

  // Screen Reader Announcements
  private initializeAnnouncer() {
    this.announcer = document.createElement('div');
    this.announcer.setAttribute('aria-live', 'polite');
    this.announcer.setAttribute('aria-atomic', 'true');
    this.announcer.style.cssText = `
      position: absolute;
      left: -10000px;
      width: 1px;
      height: 1px;
      overflow: hidden;
    `;
    document.body.appendChild(this.announcer);
  }

  public announce(message: string, priority: 'polite' | 'assertive' = 'polite') {
    if (!this.announcer) return;
    
    this.announcer.setAttribute('aria-live', priority);
    this.announcer.textContent = message;
    
    // Clear after announcement to ensure repeat announcements work
    setTimeout(() => {
      if (this.announcer) {
        this.announcer.textContent = '';
      }
    }, 1000);
  }

  // Keyboard Navigation
  private setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // ESC key handling
      if (e.key === 'Escape') {
        this.handleEscapeKey();
      }
      
      // Tab trapping for modals
      if (e.key === 'Tab') {
        const modal = document.querySelector('[role="dialog"][aria-modal="true"]');
        if (modal) {
          this.trapFocus(e, modal as HTMLElement);
        }
      }
    });
  }

  private handleEscapeKey() {
    // Close modals
    const modals = document.querySelectorAll('[role="dialog"][aria-modal="true"]');
    modals.forEach(modal => {
      const closeButton = modal.querySelector('[aria-label*="close"], [aria-label*="Close"]');
      if (closeButton) {
        (closeButton as HTMLElement).click();
      }
    });

    // Close dropdowns
    const dropdowns = document.querySelectorAll('[aria-expanded="true"]');
    dropdowns.forEach(dropdown => {
      dropdown.setAttribute('aria-expanded', 'false');
    });
  }

  private trapFocus(e: KeyboardEvent, container: HTMLElement) {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as NodeListOf<HTMLElement>;
    
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey && document.activeElement === firstElement) {
      e.preventDefault();
      lastElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
      e.preventDefault();
      firstElement.focus();
    }
  }

  // Focus Management
  private setupFocusManagement() {
    document.addEventListener('focusin', (e) => {
      const target = e.target as HTMLElement;
      if (target && target.tagName) {
        this.focusHistory.push(target);
        if (this.focusHistory.length > 10) {
          this.focusHistory.shift();
        }
      }
    });
  }

  public saveFocus(): HTMLElement | null {
    return document.activeElement as HTMLElement;
  }

  public restoreFocus(element?: HTMLElement | null) {
    const target = element || this.focusHistory[this.focusHistory.length - 1];
    if (target && target.focus) {
      target.focus();
    }
  }

  // Color Contrast Validation
  public static validateColorContrast(
    foreground: string, 
    background: string, 
    isLargeText = false
  ): { ratio: number; passes: boolean; level: 'AA' | 'AAA' | 'fail' } {
    const ratio = this.calculateContrastRatio(foreground, background);
    const minimumRatio = isLargeText ? 3 : 4.5; // WCAG AA standards
    const preferredRatio = isLargeText ? 4.5 : 7; // WCAG AAA standards
    
    let level: 'AA' | 'AAA' | 'fail' = 'fail';
    if (ratio >= preferredRatio) level = 'AAA';
    else if (ratio >= minimumRatio) level = 'AA';
    
    return {
      ratio,
      passes: ratio >= minimumRatio,
      level
    };
  }

  private static calculateContrastRatio(color1: string, color2: string): number {
    const l1 = this.getLuminance(color1);
    const l2 = this.getLuminance(color2);
    const brightest = Math.max(l1, l2);
    const darkest = Math.min(l1, l2);
    return (brightest + 0.05) / (darkest + 0.05);
  }

  private static getLuminance(color: string): number {
    const rgb = this.hexToRgb(color);
    if (!rgb) return 0;
    
    const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  private static hexToRgb(hex: string): { r: number; g: number; b: number } | null {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  }

  // Reduced Motion Detection
  public static prefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // High Contrast Detection
  public static prefersHighContrast(): boolean {
    return window.matchMedia('(prefers-contrast: high)').matches;
  }

  // Screen Reader Detection
  public static isScreenReaderActive(): boolean {
    // This is a heuristic and not 100% reliable
    return !!(
      navigator.userAgent.match(/JAWS|NVDA|SAPI|Dragon|ZoomText|Magic|Supernova|Dolphin/i) ||
      window.speechSynthesis?.getVoices().length > 0
    );
  }

  // Accessibility Testing Utilities
  public static runAccessibilityAudit(): AccessibilityAuditResult {
    const issues: AccessibilityIssue[] = [];
    
    // Check for missing alt text
    const images = document.querySelectorAll('img:not([alt])');
    images.forEach((img, index) => {
      issues.push({
        type: 'missing-alt-text',
        severity: 'error',
        element: img as HTMLElement,
        message: 'Image missing alt attribute',
        wcagReference: '1.1.1'
      });
    });

    // Check for missing form labels
    const inputs = document.querySelectorAll('input:not([aria-label]):not([aria-labelledby])');
    inputs.forEach(input => {
      const label = document.querySelector(`label[for="${input.id}"]`);
      if (!label && !input.closest('label')) {
        issues.push({
          type: 'missing-form-label',
          severity: 'error',
          element: input as HTMLElement,
          message: 'Form input missing accessible label',
          wcagReference: '3.3.2'
        });
      }
    });

    // Check for insufficient color contrast
    const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, div, button, a');
    textElements.forEach(element => {
      const styles = window.getComputedStyle(element);
      const color = styles.color;
      const backgroundColor = styles.backgroundColor;
      
      if (color && backgroundColor && color !== 'rgba(0, 0, 0, 0)' && backgroundColor !== 'rgba(0, 0, 0, 0)') {
        const contrast = this.validateColorContrast(color, backgroundColor);
        if (!contrast.passes) {
          issues.push({
            type: 'insufficient-contrast',
            severity: 'warning',
            element: element as HTMLElement,
            message: `Color contrast ratio ${contrast.ratio.toFixed(2)} does not meet WCAG AA standards`,
            wcagReference: '1.4.3'
          });
        }
      }
    });

    // Check for missing heading hierarchy
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    let previousLevel = 0;
    headings.forEach(heading => {
      const level = parseInt(heading.tagName.charAt(1));
      if (level > previousLevel + 1) {
        issues.push({
          type: 'heading-hierarchy',
          severity: 'warning',
          element: heading as HTMLElement,
          message: 'Heading levels should not skip (e.g., h1 to h3)',
          wcagReference: '1.3.1'
        });
      }
      previousLevel = level;
    });

    return {
      timestamp: new Date(),
      totalIssues: issues.length,
      errorCount: issues.filter(i => i.severity === 'error').length,
      warningCount: issues.filter(i => i.severity === 'warning').length,
      issues,
      score: Math.max(0, 100 - (issues.length * 5)) // Simple scoring
    };
  }
}

export interface AccessibilityIssue {
  type: string;
  severity: 'error' | 'warning' | 'info';
  element: HTMLElement;
  message: string;
  wcagReference: string;
}

export interface AccessibilityAuditResult {
  timestamp: Date;
  totalIssues: number;
  errorCount: number;
  warningCount: number;
  issues: AccessibilityIssue[];
  score: number;
}

// React Hook for Accessibility
export function useAccessibility() {
  const a11y = AccessibilityManager.getInstance();

  return {
    announce: (message: string, priority?: 'polite' | 'assertive') => 
      a11y.announce(message, priority),
    saveFocus: () => a11y.saveFocus(),
    restoreFocus: (element?: HTMLElement | null) => a11y.restoreFocus(element),
    prefersReducedMotion: AccessibilityManager.prefersReducedMotion(),
    prefersHighContrast: AccessibilityManager.prefersHighContrast(),
    runAudit: AccessibilityManager.runAccessibilityAudit
  };
}

// Accessibility-aware component utilities
export const a11yProps = {
  // Skip link for keyboard navigation
  skipLink: {
    href: '#main-content',
    className: 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded z-50',
    children: 'Skip to main content'
  },
  
  // Screen reader only class
  srOnly: 'absolute left-[-10000px] width-[1px] height-[1px] overflow-hidden',
  
  // Focus visible styles
  focusVisible: 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[var(--background-color)]'
};

export default AccessibilityManager;