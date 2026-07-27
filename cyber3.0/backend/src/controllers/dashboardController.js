'use strict';
const db = require('../db');

async function getDashboard(req, res, next) {
  try {
    const userId = req.user.id;

    const enrollments = await db('enrollments')
      .join('courses', 'enrollments.course_id', 'courses.id')
      .where('enrollments.user_id', userId)
      .select('courses.id', 'courses.title', 'courses.slug', 'courses.level', 'enrollments.enrolled_at', 'enrollments.completed_at');

    const completedLessons = await db('lesson_completions').where({ user_id: userId }).count('* as count').first();
    const quizAttempts = await db('quiz_attempts').where({ user_id: userId }).orderBy('attempted_at', 'desc').limit(5);
    const certificates = await db('certificates')
      .join('courses', 'certificates.course_id', 'courses.id')
      .where('certificates.user_id', userId)
      .select('certificates.certificate_id', 'certificates.issued_at', 'courses.title');

    // Progress per course
    for (const e of enrollments) {
      const allLessons = await db('lessons')
        .join('modules', 'lessons.module_id', 'modules.id')
        .where('modules.course_id', e.id)
        .count('lessons.id as count').first();
      const done = await db('lesson_completions')
        .join('lessons', 'lesson_completions.lesson_id', 'lessons.id')
        .join('modules', 'lessons.module_id', 'modules.id')
        .where('modules.course_id', e.id)
        .where('lesson_completions.user_id', userId)
        .count('lesson_completions.id as count').first();
      const total = parseInt(allLessons.count) || 0;
      const completed = parseInt(done.count) || 0;
      e.progress = total ? Math.round((completed / total) * 100) : 0;
      e.lessonsCompleted = completed;
      e.lessonsTotal = total;
    }

    return res.json({
      enrollments,
      stats: { lessonsCompleted: parseInt(completedLessons.count), certificatesEarned: certificates.length, coursesEnrolled: enrollments.length },
      recentQuizAttempts: quizAttempts,
      certificates,
    });
  } catch (err) { next(err); }
}

module.exports = { getDashboard };
