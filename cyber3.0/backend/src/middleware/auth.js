'use strict';
const { verifyAccessToken } = require('../utils/tokens');
const db = require('../db');

async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token) return res.status(401).json({ error: 'Authentication required.' });
    const payload = verifyAccessToken(token);
    const user = await db('users').where({ id: payload.sub }).first();
    if (!user || !user.is_active) return res.status(401).json({ error: 'Account inactive or not found.' });
    req.user = { id: user.id, role: user.role, email: user.email, fullName: user.full_name };
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions.' });
    }
    next();
  };
}

async function optionalAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token) return next();
    const payload = verifyAccessToken(token);
    const user = await db('users').where({ id: payload.sub }).first();
    if (user && user.is_active) {
      req.user = { id: user.id, role: user.role, email: user.email, fullName: user.full_name };
    }
    return next();
  } catch {
    return next();
  }
}

module.exports = { requireAuth, requireRole, optionalAuth };
