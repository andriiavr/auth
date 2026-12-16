import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { readDb } from './db.js';

const scryptAsync = promisify(scrypt);

export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const hash = await scryptAsync(password, salt, 64);
  return `${salt}:${hash.toString('hex')}`;
}

export async function verifyPassword(password, stored) {
  const [salt, hashHex] = stored.split(':');
  const hash = await scryptAsync(password, salt, 64);
  return timingSafeEqual(hash, Buffer.from(hashHex, 'hex'));
}

export function createToken() {
  return randomBytes(32).toString('hex');
}

// Те, що бачить клієнт: без пароля і токена
export function publicUser({ name, email }) {
  return { name, email };
}

/*
 * Middleware: перевіряє заголовок Authorization: Bearer <token>
 * і кладе знайденого користувача в req.user
 */
export async function authenticate(req, res, next) {
  const [type, token] = (req.get('Authorization') ?? '').split(' ');

  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Потрібна авторизація' });
  }

  const db = await readDb();
  const user = db.users.find(u => u.token === token);

  if (!user) {
    return res.status(401).json({ message: 'Потрібна авторизація' });
  }

  req.user = user;
  next();
}