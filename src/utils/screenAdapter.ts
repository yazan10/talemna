// Screen Dimension & Device Intelligence Engine
// Automatically detects device hardware, screen proportions, orientation, and viewport dynamics on launch
// and continuously synchronizes CSS variables and layout metrics for a flawless experience across all browsers and devices.

export interface DeviceScreenMetrics {
  deviceType: 'mobile' | 'tablet' | 'laptop' | 'desktop' | 'ultrawide';
  os: 'ios' | 'android' | 'macos' | 'windows' | 'linux' | 'other';
  browser: 'safari' | 'chrome' | 'firefox' | 'edge' | 'other';
  orientation: 'portrait' | 'landscape';
  width: number;
  height: number;
  availHeight: number;
  dpr: number;
  isTouchDevice: boolean;
  hasNotch: boolean;
  isStandalonePwa: boolean;
  scaleFactor: number;
}

let activeMetrics: DeviceScreenMetrics = {
  deviceType: 'desktop',
  os: 'other',
  browser: 'other',
  orientation: 'landscape',
  width: typeof window !== 'undefined' ? window.innerWidth : 1200,
  height: typeof window !== 'undefined' ? window.innerHeight : 800,
  availHeight: typeof window !== 'undefined' ? window.screen.availHeight : 800,
  dpr: typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
  isTouchDevice: false,
  hasNotch: false,
  isStandalonePwa: false,
  scaleFactor: 1,
};

export function detectDeviceOS(): DeviceScreenMetrics['os'] {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || navigator.vendor || (window as any).opera || '';
  if (/iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream) return 'ios';
  if (/android/i.test(ua)) return 'android';
  if (/Macintosh|Mac OS X/i.test(ua)) return 'macos';
  if (/Windows/i.test(ua)) return 'windows';
  if (/Linux/i.test(ua)) return 'linux';
  return 'other';
}

export function detectBrowser(): DeviceScreenMetrics['browser'] {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  if (/Edg/i.test(ua)) return 'edge';
  if (/Firefox/i.test(ua)) return 'firefox';
  if (/Chrome/i.test(ua) && !/Edg/i.test(ua)) return 'chrome';
  if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) return 'safari';
  return 'other';
}

export function calculateDeviceMetrics(): DeviceScreenMetrics {
  if (typeof window === 'undefined') return activeMetrics;

  const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
  const height = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
  const dpr = window.devicePixelRatio || 1;
  const orientation: DeviceScreenMetrics['orientation'] = width < height ? 'portrait' : 'landscape';

  let deviceType: DeviceScreenMetrics['deviceType'] = 'desktop';
  if (width < 640) {
    deviceType = 'mobile';
  } else if (width >= 640 && width < 1024) {
    deviceType = 'tablet';
  } else if (width >= 1024 && width < 1440) {
    deviceType = 'laptop';
  } else if (width >= 1440 && width < 1920) {
    deviceType = 'desktop';
  } else {
    deviceType = 'ultrawide';
  }

  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const isStandalonePwa = window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true;

  // Approximate notch detection on modern iPhones
  const hasNotch = (detectDeviceOS() === 'ios' && (height >= 812 || width >= 812));

  // Compute adaptive UI scaling ratio based on viewport width
  let scaleFactor = 1;
  if (width <= 360) {
    scaleFactor = 0.92; // Compact phones (SE, Galaxy A0x)
  } else if (width <= 414) {
    scaleFactor = 1.0;  // Standard mobile phones
  } else if (width <= 768) {
    scaleFactor = 1.02; // Large mobile / Foldables
  } else {
    scaleFactor = 1.0;
  }

  activeMetrics = {
    deviceType,
    os: detectDeviceOS(),
    browser: detectBrowser(),
    orientation,
    width,
    height,
    availHeight: window.screen.availHeight || height,
    dpr,
    isTouchDevice,
    hasNotch,
    isStandalonePwa,
    scaleFactor,
  };

  return activeMetrics;
}

/**
 * Injects dynamic CSS Custom Properties for true viewport height/width and device adaptation
 */
export function applyScreenAdaptationCSS(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const metrics = calculateDeviceMetrics();
  const root = document.documentElement;

  // Accurate Viewport Height calculation (prevents 100vh jumping with mobile address bars)
  const vh = window.innerHeight * 0.01;
  const vw = window.innerWidth * 0.01;

  root.style.setProperty('--vh', `${vh}px`);
  root.style.setProperty('--vw', `${vw}px`);
  root.style.setProperty('--real-screen-width', `${metrics.width}px`);
  root.style.setProperty('--real-screen-height', `${metrics.height}px`);
  root.style.setProperty('--device-scale', `${metrics.scaleFactor}`);
  root.style.setProperty('--device-dpr', `${metrics.dpr}`);

  // Data attributes for pure CSS targeting
  root.setAttribute('data-device', metrics.deviceType);
  root.setAttribute('data-os', metrics.os);
  root.setAttribute('data-browser', metrics.browser);
  root.setAttribute('data-orientation', metrics.orientation);
  root.setAttribute('data-touch', metrics.isTouchDevice ? 'true' : 'false');
}

/**
 * Initializes the background screen auto-measuring engine on launch
 */
export function initScreenAdaptationEngine(): () => void {
  if (typeof window === 'undefined') return () => {};

  applyScreenAdaptationCSS();

  let resizeTimeout: any = null;
  const handleResizeOrOrientation = () => {
    applyScreenAdaptationCSS();
    if (resizeTimeout) clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      applyScreenAdaptationCSS();
      window.dispatchEvent(new CustomEvent('screen-metrics-changed', { detail: calculateDeviceMetrics() }));
    }, 100);
  };

  window.addEventListener('resize', handleResizeOrOrientation, { passive: true });
  window.addEventListener('orientationchange', handleResizeOrOrientation, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      applyScreenAdaptationCSS();
    }
  });

  return () => {
    window.removeEventListener('resize', handleResizeOrOrientation);
    window.removeEventListener('orientationchange', handleResizeOrOrientation);
  };
}

export function getCurrentScreenMetrics(): DeviceScreenMetrics {
  return activeMetrics;
}
