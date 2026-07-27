'use strict';
const express = require('express');
const courseCtrl = require('../controllers/courseController');
const quizCtrl = require('../controllers/quizController');
const dashCtrl = require('../controllers/dashboardController');
const { requireAuth, optionalAuth } = require('../middleware/auth');
const { quizLimiter } = require('../middleware/rateLimiters');
const { body, param } = require('express-validator');
const validate = require('../middleware/validate');
const router = express.Router();

const submitQuizRules = [
  param('moduleId').isInt().toInt(),
  body('answers').isArray({ min: 1, max: 50 }),
  body('answers.*.questionId').isInt(),
  body('answers.*.selectedIndex').isInt({ min: 0, max: 10 }),
];

const capstoneRules = [
  param('moduleId').isInt().toInt(),
  body('content').isString().trim().isLength({ min: 20, max: 20000 }),
];

router.get('/courses', optionalAuth, courseCtrl.listCourses);
router.get('/courses/:slug', optionalAuth, courseCtrl.getCourse);
router.post('/courses/:slug/enroll', requireAuth, courseCtrl.enroll);
router.get('/lessons/:lessonId', optionalAuth, courseCtrl.getLesson);
router.post('/lessons/:lessonId/complete', requireAuth, courseCtrl.completeLesson);
router.get('/modules/:moduleId/quiz', optionalAuth, quizCtrl.getQuiz);
router.post('/modules/:moduleId/quiz/submit', requireAuth, quizLimiter, submitQuizRules, validate, quizCtrl.submitQuiz);
router.post('/modules/:moduleId/capstone', requireAuth, capstoneRules, validate, quizCtrl.submitCapstone);
router.get('/capstones/mine', requireAuth, quizCtrl.myCapstones);
router.get('/dashboard', requireAuth, dashCtrl.getDashboard);

module.exports = router;
