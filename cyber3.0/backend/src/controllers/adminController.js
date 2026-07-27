'use strict';
const db = require('../db');

async function listUsers(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 50, 100);
    const offset = (page - 1) * limit;
    const users = await db('users').select('id', 'full_name', 'email', 'role', 'is_active', 'organization', 'created_at').orderBy('created_at', 'desc').limit(limit).offset(offset);
    const [{ count }] = await db('users').count('* as count');
    return res.json({ users, total: parseInt(count), page, limit });
  } catch (err) { next(err); }
}

async function setUserActive(req, res, next) {
  try {
    await db('users').where({ id: req.params.userId }).update({ is_active: req.body.isActive });
    return res.json({ message: 'User status updated.' });
  } catch (err) { next(err); }
}

async function setUserRole(req, res, next) {
  try {
    if (req.params.userId == req.user.id) return res.status(400).json({ error: 'Cannot change your own role.' });
    await db('users').where({ id: req.params.userId }).update({ role: req.body.role });
    return res.json({ message: 'Role updated.' });
  } catch (err) { next(err); }
}

async function listCapstoneSubmissions(req, res, next) {
  try {
    const subs = await db('capstone_submissions')
      .join('users', 'capstone_submissions.user_id', 'users.id')
      .join('modules', 'capstone_submissions.module_id', 'modules.id')
      .select('capstone_submissions.*', 'users.full_name', 'users.email', 'modules.title as module_title')
      .orderBy('capstone_submissions.created_at', 'desc');
    return res.json({ submissions: subs });
  } catch (err) { next(err); }
}

async function reviewCapstone(req, res, next) {
  try {
    const { feedback, status } = req.body;
    await db('capstone_submissions').where({ id: req.params.submissionId }).update({ feedback, status });
    return res.json({ message: 'Submission reviewed.' });
  } catch (err) { next(err); }
}

async function listAuditLogs(req, res, next) {
  try {
    const logs = await db('audit_logs').orderBy('created_at', 'desc').limit(200);
    return res.json({ logs });
  } catch (err) { next(err); }
}

async function getStats(req, res, next) {
  try {
    const [users] = await db('users').count('* as count');
    const [enrollments] = await db('enrollments').count('* as count');
    const [certs] = await db('certificates').count('* as count');
    const [completions] = await db('lesson_completions').count('* as count');
    return res.json({
      totalUsers: parseInt(users.count),
      totalEnrollments: parseInt(enrollments.count),
      totalCertificates: parseInt(certs.count),
      totalLessonCompletions: parseInt(completions.count),
    });
  } catch (err) { next(err); }
}

module.exports = { listUsers, setUserActive, setUserRole, listCapstoneSubmissions, reviewCapstone, listAuditLogs, getStats };
