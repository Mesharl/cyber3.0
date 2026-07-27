'use strict';
const express = require('express');
const ctrl = require('../controllers/authController');
const { registerRules, loginRules, changePasswordRules } = require('../validators/authValidators');
const validate = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiters');
const router = express.Router();

router.post('/register', authLimiter, registerRules, validate, ctrl.register);
router.post('/login', authLimiter, loginRules, validate, ctrl.login);
router.post('/refresh', authLimiter, ctrl.refresh);
router.post('/logout', ctrl.logout);
router.get('/me', requireAuth, ctrl.me);
router.post('/change-password', requireAuth, changePasswordRules, validate, ctrl.changePassword);

module.exports = router;
