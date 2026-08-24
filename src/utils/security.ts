/**
 * Enterprise Grade Security & Anti-Exploit Toolkit (2026 Standards)
 * Multi-layer security: XSS Sanitization, Safe JSON handling, Brute-Force Rate Limiting,
 * Prototype-Pollution Prevention, and Admin Session Verification.
 */

// 1. XSS & HTML Injection Sanitization
export const sanitizeText = (input: string | undefined | null): string => {
  if (!input) return '';
  if (typeof input !== 'string') return String(input);

  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .replace(/javascript:/gi, '')
    .replace(/data:text\/html/gi, '')
    .replace(/vbscript:/gi, '')
    .replace(/on\w+=/gi, '') // Strips inline handlers like onerror=, onclick=
    .trim();
};

export const sanitizePlainString = (input: string | undefined | null): string => {
  if (!input) return '';
  if (typeof input !== 'string') return String(input);
  
  // Strips all HTML/XML tags completely
  return input
    .replace(/<[^>]*>?/gm, '')
    .replace(/javascript:/gi, '')
    .replace(/data:/gi, '')
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, '') // Strips malicious ASCII control characters
    .trim();
};

// 2. Safe JSON Parser (Anti-Crash & Prototype-Pollution Shield)
export const safeJsonParse = <T>(jsonString: string | null, fallback: T): T => {
  if (!jsonString) return fallback;
  try {
    const parsed = JSON.parse(jsonString, (key, value) => {
      // Prevent Prototype Pollution
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        return undefined;
      }
      return value;
    });
    return (parsed !== null && parsed !== undefined) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

// 3. Brute Force Protection & Rate Limiting
interface RateLimitRecord {
  attempts: number;
  lastAttempt: number;
  lockedUntil: number;
}

const RATE_LIMIT_PREFIX = 'yzn_sec_rate_';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000; // 5 minutes lockout

export const securityRateLimiter = {
  checkAttemptAllowed(identifier: string): { allowed: boolean; waitSeconds?: number } {
    try {
      const key = `${RATE_LIMIT_PREFIX}${identifier.toLowerCase().replace(/\s+/g, '')}`;
      const recordStr = localStorage.getItem(key);
      if (!recordStr) return { allowed: true };

      const record: RateLimitRecord = safeJsonParse(recordStr, { attempts: 0, lastAttempt: 0, lockedUntil: 0 });
      const now = Date.now();

      if (record.lockedUntil > now) {
        const remainingSec = Math.ceil((record.lockedUntil - now) / 1000);
        return { allowed: false, waitSeconds: remainingSec };
      }

      // Reset if lockout expired
      if (record.lockedUntil > 0 && record.lockedUntil <= now) {
        localStorage.removeItem(key);
        return { allowed: true };
      }

      return { allowed: true };
    } catch {
      return { allowed: true };
    }
  },

  recordFailedAttempt(identifier: string): { locked: boolean; remainingAttempts: number; waitSeconds?: number } {
    try {
      const key = `${RATE_LIMIT_PREFIX}${identifier.toLowerCase().replace(/\s+/g, '')}`;
      const recordStr = localStorage.getItem(key);
      const now = Date.now();
      const record: RateLimitRecord = recordStr
        ? safeJsonParse(recordStr, { attempts: 0, lastAttempt: now, lockedUntil: 0 })
        : { attempts: 0, lastAttempt: now, lockedUntil: 0 };

      // If attempts are older than 15 minutes, reset count
      if (now - record.lastAttempt > 15 * 60 * 1000) {
        record.attempts = 0;
      }

      record.attempts += 1;
      record.lastAttempt = now;

      if (record.attempts >= MAX_FAILED_ATTEMPTS) {
        record.lockedUntil = now + LOCKOUT_DURATION_MS;
        localStorage.setItem(key, JSON.stringify(record));
        return { locked: true, remainingAttempts: 0, waitSeconds: Math.ceil(LOCKOUT_DURATION_MS / 1000) };
      }

      localStorage.setItem(key, JSON.stringify(record));
      return { locked: false, remainingAttempts: MAX_FAILED_ATTEMPTS - record.attempts };
    } catch {
      return { locked: false, remainingAttempts: 3 };
    }
  },

  resetAttempts(identifier: string): void {
    try {
      const key = `${RATE_LIMIT_PREFIX}${identifier.toLowerCase().replace(/\s+/g, '')}`;
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  },
};

// 4. Secure Admin Session Handling
const ADMIN_SESSION_KEY = 'yazan_admin_auth_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 Hours

export const secureAdminSession = {
  createSession(): void {
    try {
      const sessionData = {
        token: `yaz_adm_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
        created: Date.now(),
        expires: Date.now() + SESSION_TTL_MS,
      };
      sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(sessionData));
    } catch {
      // ignore
    }
  },

  isValid(): boolean {
    try {
      const dataStr = sessionStorage.getItem(ADMIN_SESSION_KEY);
      if (!dataStr) return false;
      const data = safeJsonParse<{ expires: number }>(dataStr, { expires: 0 });
      return data.expires > Date.now();
    } catch {
      return false;
    }
  },

  destroy(): void {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
  },
};
