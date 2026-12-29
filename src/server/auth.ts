import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { db, verifyPassword } from './db';

const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const COOKIE_NAME = 'mw_admin_session';

// In-memory brute force protection
interface LoginAttempt {
  count: number;
  lastAttempt: number;
  blockedUntil?: number;
}
const loginAttempts = new Map<string, LoginAttempt>();

export function createSessionToken(userId: string, email: string): string {
  const payload = {
    userId,
    email,
    expiresAt: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
  };
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('base64url');
  return `${data}.${signature}`;
}

export function verifySessionToken(token: string): { userId: string; email: string } | null {
  if (!token || !token.includes('.')) return null;
  const [data, signature] = token.split('.');
  const expectedSignature = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('base64url');

  if (signature !== expectedSignature) return null;

  try {
    const payload = JSON.parse(Buffer.from(data, 'base64url').toString('utf-8'));
    if (payload.expiresAt < Date.now()) {
      return null;
    }
    return { userId: payload.userId, email: payload.email };
  } catch {
    return null;
  }
}

export function checkLoginRateLimit(ip: string): { allowed: boolean; waitMinutes?: number } {
  const now = Date.now();
  const attempt = loginAttempts.get(ip);
  if (!attempt) return { allowed: true };

  if (attempt.blockedUntil && attempt.blockedUntil > now) {
    const waitMinutes = Math.ceil((attempt.blockedUntil - now) / 60000);
    return { allowed: false, waitMinutes };
  }

  // Clear expired block
  if (attempt.blockedUntil && attempt.blockedUntil <= now) {
    loginAttempts.delete(ip);
    return { allowed: true };
  }

  return { allowed: true };
}

export function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const attempt = loginAttempts.get(ip) || { count: 0, lastAttempt: now };
  attempt.count += 1;
  attempt.lastAttempt = now;

  if (attempt.count >= 5) {
    attempt.blockedUntil = now + 15 * 60 * 1000; // 15 min lock
  }
  loginAttempts.set(ip, attempt);
}

export function recordSuccessfulLogin(ip: string): void {
  loginAttempts.delete(ip);
}

export interface AuthenticatedRequest extends Request {
  adminUser?: {
    userId: string;
    email: string;
  };
}

export function requireAdminAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    res.status(401).json({ error: 'Authentication required. Please log in to admin.' });
    return;
  }

  const session = verifySessionToken(token);
  if (!session) {
    res.status(401).json({ error: 'Invalid or expired session. Please log in again.' });
    return;
  }

  req.adminUser = session;
  next();
}

export { COOKIE_NAME };
