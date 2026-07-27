'use strict';
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const db = require('../db');
const { signAccessToken, signRefreshToken, verifyRefreshToken, hashToken } = require('../utils/tokens');
const logger = require('../utils/logger');

const REFRESH_COOKIE = 'refresh_token';
const COOKIE_OPTS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/api/auth',
};

async function auditLog(userId, action, req, details) {
  await db('audit_logs').insert({ user_id: userId, action, ip_address: req.ip, details: JSON.stringify(details) }).catch(() => {});
}

async function register(req, res, next) {
  try {
    const { full_name, email, password, organization } = req.body;
    const existing = await db('users').where({ email }).first();
    if (existing) return res.status(409).json({ error: 'An account with this email already exists.' });

    const password_hash = await bcrypt.hash(password, 12);
    const [user] = await db('users').insert({ full_name, email, password_hash, organization, role: 'learner', email_verified: true }).returning(['id', 'email', 'role', 'full_name']);

    const accessToken = signAccessToken({ sub: user.id, role: user.role });
    const refreshRaw = uuidv4();
    const tokenHash = hashToken(refreshRaw);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await db('refresh_tokens').insert({ user_id: user.id, token_hash: tokenHash, expires_at: expiresAt, device_hint: req.headers['user-agent']?.slice(0, 255) });

    await auditLog(user.id, 'REGISTER', req, { email });
    res.cookie(REFRESH_COOKIE, refreshRaw, COOKIE_OPTS);
    return res.status(201).json({ accessToken, user: { id: user.id, email: user.email, role: user.role, fullName: user.full_name } });
  } catch (err) { next(err); }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await db('users').where({ email }).first();
    if (!user || !user.is_active) {
      await new Promise(r => setTimeout(r, 200)); // timing safe
      return res.status(401).json({ error: 'Invalid credentials.' });
    }
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      await auditLog(user.id, 'LOGIN_FAILED', req, { email });
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const accessToken = signAccessToken({ sub: user.id, role: user.role });
    const refreshRaw = uuidv4();
    await db('refresh_tokens').insert({
      user_id: user.id,
      token_hash: hashToken(refreshRaw),
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      device_hint: req.headers['user-agent']?.slice(0, 255),
    });

    await auditLog(user.id, 'LOGIN', req, {});
    res.cookie(REFRESH_COOKIE, refreshRaw, COOKIE_OPTS);
    return res.json({ accessToken, user: { id: user.id, email: user.email, role: user.role, fullName: user.full_name } });
  } catch (err) { next(err); }
}

async function refresh(req, res, next) {
  try {
    const raw = req.cookies[REFRESH_COOKIE];
    if (!raw) return res.status(401).json({ error: 'No refresh token.' });
    let payload;
    try { payload = verifyRefreshToken(raw); } catch { return res.status(401).json({ error: 'Invalid refresh token.' }); }
    const stored = await db('refresh_tokens').where({ token_hash: hashToken(raw) }).first();
    if (!stored || new Date(stored.expires_at) < new Date()) {
      res.clearCookie(REFRESH_COOKIE, { path: '/api/auth' });
      return res.status(401).json({ error: 'Session expired.' });
    }
    const user = await db('users').where({ id: payload.sub }).first();
    if (!user || !user.is_active) return res.status(401).json({ error: 'Account inactive.' });

    // Rotate
    await db('refresh_tokens').where({ id: stored.id }).delete();
    const newRaw = uuidv4();
    await db('refresh_tokens').insert({ user_id: user.id, token_hash: hashToken(newRaw), expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });
    const accessToken = signAccessToken({ sub: user.id, role: user.role });

    res.cookie(REFRESH_COOKIE, newRaw, COOKIE_OPTS);
    return res.json({ accessToken });
  } catch (err) { next(err); }
}

async function logout(req, res, next) {
  try {
    const raw = req.cookies[REFRESH_COOKIE];
    if (raw) await db('refresh_tokens').where({ token_hash: hashToken(raw) }).delete().catch(() => {});
    res.clearCookie(REFRESH_COOKIE, { path: '/api/auth' });
    return res.json({ message: 'Logged out.' });
  } catch (err) { next(err); }
}

async function me(req, res, next) {
  try {
    const user = await db('users').where({ id: req.user.id }).select('id', 'email', 'full_name', 'role', 'organization', 'bio', 'created_at').first();
    return res.json({ user });
  } catch (err) { next(err); }
}

async function changePassword(req, res, next) {
  try {
    const { current_password, new_password } = req.body;
    const user = await db('users').where({ id: req.user.id }).first();
    const match = await bcrypt.compare(current_password, user.password_hash);
    if (!match) return res.status(400).json({ error: 'Current password is incorrect.' });
    const hash = await bcrypt.hash(new_password, 12);
    await db('users').where({ id: req.user.id }).update({ password_hash: hash });
    await db('refresh_tokens').where({ user_id: req.user.id }).delete();
    res.clearCookie(REFRESH_COOKIE, { path: '/api/auth' });
    await auditLog(req.user.id, 'PASSWORD_CHANGED', req, {});
    return res.json({ message: 'Password changed. Please log in again.' });
  } catch (err) { next(err); }
}

module.exports = { register, login, refresh, logout, me, changePassword };
