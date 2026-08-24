// Cyber Defense & Anti-Tamper Shield
// Protects source code, blocks inspect element / devtools shortcuts, and triggers lock on breach.

export interface ThreatTelemetry {
  threatType: string;
  detectedAt: string;
  fingerprint: string;
  simulatedIp: string;
  userAgent: string;
  platform: string;
  screenRes: string;
  threatLevel: 'CRITICAL' | 'SEVERE';
}

type ThreatCallback = (telemetry: ThreatTelemetry) => void;

let threatListener: ThreatCallback | null = null;
let isThreatActive = false;

export const cyberDefense = {
  onThreatDetected(callback: ThreatCallback) {
    threatListener = callback;
  },

  triggerThreat(threatType: string) {
    if (isThreatActive) return;
    isThreatActive = true;

    // Play synthetic browser audio alarm using Web Audio API
    try {
      if (typeof window !== 'undefined' && (window.AudioContext || (window as any).webkitAudioContext)) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.5);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1);
      }
    } catch {
      // Audio not permitted without interaction
    }

    const telemetry: ThreatTelemetry = {
      threatType,
      detectedAt: new Date().toISOString(),
      fingerprint: `DEV-SEC-${Math.random().toString(36).substring(2, 9).toUpperCase()}-${Date.now()}`,
      simulatedIp: `185.${Math.floor(Math.random() * 200 + 10)}.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`,
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown',
      platform: typeof navigator !== 'undefined' ? (navigator as any).platform || 'Web' : 'Web',
      screenRes: typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : '1920x1080',
      threatLevel: 'CRITICAL',
    };

    if (threatListener) {
      threatListener(telemetry);
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('cyber-threat-detected', {
          detail: {
            reason: threatType,
            payload: telemetry.simulatedIp,
            telemetry,
          },
        })
      );
    }
  },

  resetThreatState() {
    isThreatActive = false;
  },

  initAntiTamper() {
    if (typeof window === 'undefined') return () => {};

    // 1. Disable Right Click Context Menu (inspect element prevention)
    const handleContextMenu = (e: MouseEvent) => {
      // Allow right click if user is in input/textarea, otherwise prevent
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      e.preventDefault();
      // Optional subtle warning or trigger
    };

    // 2. Disable DevTools and View-Source Shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      // F12
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        e.stopPropagation();
        this.triggerThreat('محاولة فتح أدوات المطور (F12 DevTools Inspection)');
        return false;
      }

      // Ctrl+Shift+I / Cmd+Option+I (Inspect)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.keyCode === 73)) {
        e.preventDefault();
        e.stopPropagation();
        this.triggerThreat('محاولة استخراج السورس كود (DevTools Elements Inspector)');
        return false;
      }

      // Ctrl+Shift+J / Cmd+Option+J (Console)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'J' || e.key === 'j' || e.keyCode === 74)) {
        e.preventDefault();
        e.stopPropagation();
        this.triggerThreat('محاولة حقن أوامر في الكونسول (Console Intrusion Attempt)');
        return false;
      }

      // Ctrl+Shift+C / Cmd+Option+C (Select Element)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'C' || e.key === 'c' || e.keyCode === 67)) {
        e.preventDefault();
        e.stopPropagation();
        this.triggerThreat('محاولة فحص عناصر الصفحة (DOM Element Inspection)');
        return false;
      }

      // Ctrl+U / Cmd+Option+U (View Page Source)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'u' || e.key === 'U' || e.keyCode === 85)) {
        e.preventDefault();
        e.stopPropagation();
        this.triggerThreat('محاولة عرض السورس كود المصدري (View-Source Tamper)');
        return false;
      }

      // Ctrl+S (Save Page Source)
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S' || e.keyCode === 83)) {
        // Prevent page save unless in editable field
        const target = e.target as HTMLElement;
        if (!target || (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA')) {
          e.preventDefault();
        }
      }
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  },

  // Input Sanitization Threat Scanner
  scanInputForAttacks(value: string): boolean {
    if (!value || typeof value !== 'string') return false;

    const attackSignatures = [
      /<script[\s\S]*?>[\s\S]*?<\/script>/gi,
      /javascript:/gi,
      /union[\s\S]+?select/gi,
      /'\s*or\s*'1'\s*=\s*'1/gi,
      /"\s*or\s*"1"\s*=\s*"1/gi,
      /drop\s+table/gi,
      /<iframe/gi,
      /onerror\s*=/gi,
      /onload\s*=/gi,
      /exec\s*\(/gi,
    ];

    for (const signature of attackSignatures) {
      if (signature.test(value)) {
        this.triggerThreat(`محاولة حقن كود خبيث أو هجوم SQLi/XSS: ${value.substring(0, 30)}...`);
        return true;
      }
    }
    return false;
  },
};

export const initCyberSecurityShield = () => cyberDefense.initAntiTamper();
export const scanInputForAttacks = (value: string) => cyberDefense.scanInputForAttacks(value);
