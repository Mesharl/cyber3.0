'use strict';
const db = require('../db');

async function getQuiz(req, res, next) {
  try {
    const questions = await db('quiz_questions')
      .where({ module_id: req.params.moduleId })
      .select('id', 'question', 'options', 'position')
      .orderBy('position');
    return res.json({ questions });
  } catch (err) { next(err); }
}

async function submitQuiz(req, res, next) {
  try {
    const { moduleId } = req.params;
    const { answers } = req.body;
    const questions = await db('quiz_questions').where({ module_id: moduleId }).orderBy('position');
    if (!questions.length) return res.status(404).json({ error: 'Quiz not found.' });

    let score = 0;
    const results = questions.map(q => {
      const answer = answers.find(a => a.questionId === q.id);
      const correct = answer?.selectedIndex === q.correct_index;
      if (correct) score++;
      return { questionId: q.id, correct, correctIndex: q.correct_index, rationale: q.rationale, question: q.question, options: q.options };
    });

    const passed = score >= Math.ceil(questions.length * 0.8);
    await db('quiz_attempts').insert({ user_id: req.user.id, module_id: moduleId, answers: JSON.stringify(answers), score, total: questions.length, passed });
    return res.json({ score, total: questions.length, passed, results });
  } catch (err) { next(err); }
}

async function submitCapstone(req, res, next) {
  try {
    const { moduleId } = req.params;
    const { content } = req.body;
    const [sub] = await db('capstone_submissions').insert({ user_id: req.user.id, module_id: moduleId, content, status: 'submitted' }).returning('*');
    return res.status(201).json({ submission: sub });
  } catch (err) { next(err); }
}

async function myCapstones(req, res, next) {
  try {
    const subs = await db('capstone_submissions').where({ user_id: req.user.id }).orderBy('created_at', 'desc');
    return res.json({ submissions: subs });
  } catch (err) { next(err); }
}

module.exports = { getQuiz, submitQuiz, submitCapstone, myCapstones };
