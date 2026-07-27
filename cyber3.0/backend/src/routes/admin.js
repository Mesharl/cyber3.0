'use strict';
const express = require('express');
const ctrl = require('../controllers/adminController');
const { requireAuth, requireRole } = require('../middleware/auth');
const { body, param } = require('express-validator');
const validate = require('../middleware/validate');
const router = express.Router();

router.use(requireAuth, requireRole('admin'));

router.get('/users', ctrl.listUsers);
router.patch('/users/:userId/active', param('userId').isInt().toInt(), body('isActive').isBoolean(), validate, ctrl.setUserActive);
router.patch('/users/:userId/role', param('userId').isInt().toInt(), body('role').isIn(['learner', 'instructor', 'admin']), validate, ctrl.setUserRole);
router.get('/capstones', ctrl.listCapstoneSubmissions);
router.patch('/capstones/:submissionId', param('submissionId').isInt().toInt(), body('feedback').optional().isString().isLength({ max: 5000 }), body('status').optional().isIn(['submitted', 'reviewed']), validate, ctrl.reviewCapstone);
router.get('/audit-logs', ctrl.listAuditLogs);
router.get('/stats', ctrl.getStats);

module.exports = router;
