'use strict';
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const ACCESS_SECRET = process.env.JWT_SECRET || 'CHANGE_ME_IN_PRODUCTION_access';
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'CHANGE_ME_IN_PRODUCTION_refresh';
const ACCESS_EXP = '15m';
const REFRESH_EXP = '7d';

function signAccessToken(payload) {
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXP, issuer: 'cybereveryware' });
}

function signRefreshToken(payload) {
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXP, issuer: 'cybereveryware' });
}

function verifyAccessToken(token) {
  return jwt.verify(token, ACCESS_SECRET, { issuer: 'cybereveryware' });
}

function verifyRefreshToken(token) {
  return jwt.verify(token, REFRESH_SECRET, { issuer: 'cybereveryware' });
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

module.exports = { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken, hashToken };
