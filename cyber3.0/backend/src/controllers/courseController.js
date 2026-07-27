'use strict';
const db = require('../db');

async function listCourses(req, res, next) {
  try {
    const courses = await db('courses').where({ is_published: true }).orderBy('created_at', 'desc');
    return res.json({ courses });
  } catch (err) { next(err); }
}

async function getCourse(req, res, next) {
  try {
    const course = await db('courses').where({ slug: req.params.slug, is_published: true }).first();
    if (!course) return res.status(404).json({ error: 'Course not found.' });

    const modules = await db('modules').where({ course_id: course.id }).orderBy('position');
    for (const mod of modules) {
      mod.lessons = await db('lessons').where({ module_id: mod.id }).select('id', 'title', 'position', 'duration_minutes').orderBy('position');
    }

    let enrollment = null;
    if (req.user) {
      enrollment = await db('enrollments').where({ user_id: req.user.id, course_id: course.id }).first();
    }

    return res.json({ course, modules, enrolled: !!enrollment });
  } catch (err) { next(err); }
}

async function enroll(req, res, next) {
  try {
    const course = await db('courses').where({ slug: req.params.slug, is_published: true }).first();
    if (!course) return res.status(404).json({ error: 'Course not found.' });
    await db('enrollments').insert({ user_id: req.user.id, course_id: course.id }).onConflict(['user_id', 'course_id']).ignore();
    return res.json({ message: 'Enrolled successfully.', courseId: course.id });
  } catch (err) { next(err); }
}

async function getLesson(req, res, next) {
  try {
    const lesson = await db('lessons').where({ id: req.params.lessonId }).first();
    if (!lesson) return res.status(404).json({ error: 'Lesson not found.' });

    let completed = false;
    if (req.user) {
      const c = await db('lesson_completions').where({ user_id: req.user.id, lesson_id: lesson.id }).first();
      completed = !!c;
    }

    return res.json({ lesson, completed });
  } catch (err) { next(err); }
}

async function completeLesson(req, res, next) {
  try {
    const lesson = await db('lessons').where({ id: req.params.lessonId }).first();
    if (!lesson) return res.status(404).json({ error: 'Lesson not found.' });

    await db('lesson_completions').insert({ user_id: req.user.id, lesson_id: lesson.id }).onConflict(['user_id', 'lesson_id']).ignore();

    // Check course completion
    const mod = await db('modules').where({ id: lesson.module_id }).first();
    const allLessons = await db('lessons')
      .join('modules', 'lessons.module_id', 'modules.id')
      .where('modules.course_id', mod.course_id)
      .select('lessons.id');
    const completedLessons = await db('lesson_completions')
      .whereIn('lesson_id', allLessons.map(l => l.id))
      .where('user_id', req.user.id);

    let certificate = null;
    if (completedLessons.length === allLessons.length) {
      await db('enrollments').where({ user_id: req.user.id, course_id: mod.course_id }).update({ completed_at: db.fn.now() });
      const { v4: uuidv4 } = require('uuid');
      const certId = uuidv4();
      await db('certificates').insert({ user_id: req.user.id, course_id: mod.course_id, certificate_id: certId }).onConflict(['user_id', 'course_id']).ignore();
      certificate = certId;
    }

    return res.json({ message: 'Lesson marked complete.', courseCompleted: !!certificate, certificateId: certificate });
  } catch (err) { next(err); }
}

module.exports = { listCourses, getCourse, enroll, getLesson, completeLesson };
